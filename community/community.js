// Visitor comments and Question of the Day for ElderlyCare.io.
// Comments are stored in Firestore as "pending" and only appear once approved on /admin/.
import { firebaseConfig, QUESTION_START_DATE, FIREBASE_SDK_VERSION } from "./config.js";
import { QUESTIONS } from "./questions.js";
import { LOCALE, t, localizeQuestion } from "./i18n.js";

const DAY_MS = 86400000;
const MIN_FILL_MS = 4000;        // forms submitted faster than this are treated as bots
const COOLDOWN_MS = 60000;       // one post per minute per browser
const ARCHIVE_DAYS = 7;

// ---------- Question rotation ----------
function utcDayNumber(date) {
  return Math.floor(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()) / DAY_MS);
}
const startDay = Math.floor(Date.parse(QUESTION_START_DATE + "T00:00:00Z") / DAY_MS);

export function questionForDayOffset(offset = 0) {
  const day = utcDayNumber(new Date()) - offset;
  const elapsed = day - startDay;
  // Before the start date, show question 1 as today's question and no archive.
  if (elapsed < 0 && offset > 0) return null;
  const date = new Date(day * DAY_MS);
  return { ...localizeQuestion(QUESTIONS[Math.max(0, elapsed) % QUESTIONS.length]), date };
}

// ---------- Firebase (loaded only when configured) ----------
let fs = null;
async function db() {
  if (fs) return fs;
  const v = FIREBASE_SDK_VERSION;
  const app = await import(`https://www.gstatic.com/firebasejs/${v}/firebase-app.js`);
  const store = await import(`https://www.gstatic.com/firebasejs/${v}/firebase-firestore.js`);
  const instance = store.getFirestore(app.initializeApp(firebaseConfig));
  fs = { ...store, instance };
  return fs;
}
const configured = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);

async function loadApproved(field, value) {
  const f = await db();
  const q = f.query(
    f.collection(f.instance, "comments"),
    f.where("status", "==", "approved"),
    f.where(field, "==", value),
    f.orderBy("createdAt", "desc"),
    f.limit(50)
  );
  const snap = await f.getDocs(q);
  return snap.docs.map((d) => d.data());
}

async function submit(kind, questionId, name, text) {
  const f = await db();
  await f.addDoc(f.collection(f.instance, "comments"), {
    kind,
    questionId,
    name,
    text,
    status: "pending",
    createdAt: f.serverTimestamp()
  });
}

// ---------- Rendering ----------
const fmtDate = (d) => d.toLocaleDateString(LOCALE, { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

function renderList(listEl, items, emptyText) {
  listEl.replaceChildren();
  if (!items.length) {
    const p = document.createElement("p");
    p.className = "cm-empty";
    p.textContent = t(emptyText);
    listEl.append(p);
    return;
  }
  for (const c of items) {
    const art = document.createElement("article");
    art.className = "cm-item";
    const head = document.createElement("div");
    head.className = "cm-meta";
    const who = document.createElement("strong");
    who.textContent = c.name;
    head.append(who);
    if (c.createdAt && c.createdAt.toDate) {
      const when = document.createElement("span");
      when.textContent = " · " + c.createdAt.toDate().toLocaleDateString(LOCALE);
      head.append(when);
    }
    const body = document.createElement("p");
    body.textContent = c.text; // textContent only: never inject visitor HTML
    art.append(head, body);
    listEl.append(art);
  }
}

function setStatus(form, msg, kind = "") {
  const s = form.querySelector(".cm-status");
  s.textContent = t(msg);
  s.dataset.kind = kind;
}

function wireForm(form, kind, getQuestionId, onPosted) {
  const opened = Date.now();
  if (!configured) {
    form.querySelectorAll("input, textarea, button").forEach((el) => (el.disabled = true));
    setStatus(form, "Comments open soon. Check back shortly.");
    return;
  }
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = form.elements.name.value.trim();
    const text = form.elements.text.value.trim();
    if (form.elements.website.value) return; // honeypot filled: silently drop
    if (Date.now() - opened < MIN_FILL_MS) return setStatus(form, "Please take a moment and try again.", "err");
    if (!name || name.length > 60) return setStatus(form, "Please enter a name of up to 60 characters.", "err");
    if (text.length < 2 || text.length > 2000) return setStatus(form, "Comments can be 2 to 2,000 characters.", "err");
    let last = 0;
    try { last = Number(localStorage.getItem("cm-last") || 0); } catch {}
    if (Date.now() - last < COOLDOWN_MS) return setStatus(form, "Thanks! Please wait a minute before posting again.", "err");

    const btn = form.querySelector("button");
    btn.disabled = true;
    setStatus(form, "Sending…");
    try {
      await submit(kind, getQuestionId(), name, text);
      try { localStorage.setItem("cm-last", String(Date.now())); } catch {}
      form.elements.text.value = "";
      setStatus(form, "Thank you! Your comment will appear once it has been reviewed.", "ok");
      onPosted && onPosted();
    } catch (err) {
      console.error(err);
      setStatus(form, "Sorry, that didn't send. Please try again later.", "err");
    } finally {
      btn.disabled = false;
    }
  });
}

async function fillList(listEl, field, value, emptyText) {
  if (!configured) return renderList(listEl, [], emptyText);
  listEl.textContent = t("Loading…");
  try {
    renderList(listEl, await loadApproved(field, value), emptyText);
  } catch (err) {
    console.error(err);
    listEl.textContent = t("Comments could not be loaded right now.");
  }
}

// ---------- Question of the Day ----------
function initDaily() {
  const root = document.getElementById("daily");
  if (!root) return;
  const today = questionForDayOffset(0);
  if (!today) return;
  root.querySelector(".qd-date").textContent = fmtDate(today.date);
  root.querySelector(".qd-theme").textContent = today.theme;
  root.querySelector(".qd-question").textContent = today.text;
  const list = root.querySelector(".qd-answers");
  fillList(list, "questionId", today.id, "No answers yet. Be the first to share your view.");
  wireForm(root.querySelector("form"), "daily", () => today.id);

  // Recent questions archive
  const arch = root.querySelector(".qd-archive");
  for (let i = 1; i <= ARCHIVE_DAYS; i++) {
    const q = questionForDayOffset(i);
    if (!q || q.id === today.id) continue;
    const det = document.createElement("details");
    const sum = document.createElement("summary");
    const d = document.createElement("span");
    d.className = "qd-archive-date";
    d.textContent = fmtDate(q.date);
    sum.append(d, document.createTextNode(q.text));
    const body = document.createElement("div");
    body.className = "cm-list";
    det.append(sum, body);
    det.addEventListener("toggle", () => {
      if (det.open && !det.dataset.loaded) {
        det.dataset.loaded = "1";
        fillList(body, "questionId", q.id, "No answers were shared for this question.");
      }
    });
    arch.append(det);
  }
  if (!arch.children.length) arch.closest(".qd-archive-wrap").hidden = true;
}

// ---------- General comments ----------
function initTalk() {
  const root = document.getElementById("talk");
  if (!root) return;
  fillList(root.querySelector(".cm-list"), "kind", "general", "No comments yet. Start the conversation.");
  wireForm(root.querySelector("form"), "general", () => "");
}

initDaily();
initTalk();
