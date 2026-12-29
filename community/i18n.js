// Translations for the comment forms and Question of the Day.
// The page language comes from <html lang>. Anything missing here falls back to English.
// Question translations are keyed by the ids in questions.js: if you reword an English
// question there, update its zh and ja versions here too.
const UI = {
  zh: {
    "Comments open soon. Check back shortly.": "留言功能即將開放，請稍後再回來看看。",
    "Please take a moment and try again.": "請稍等一下再試一次。",
    "Please enter a name of up to 60 characters.": "請輸入姓名（最多 60 個字元）。",
    "Comments can be 2 to 2,000 characters.": "內容長度須為 2 至 2,000 個字元。",
    "Thanks! Please wait a minute before posting again.": "謝謝！請等一分鐘後再發表。",
    "Sending…": "傳送中…",
    "Thank you! Your comment will appear once it has been reviewed.": "謝謝您！留言經審核後就會顯示。",
    "Sorry, that didn't send. Please try again later.": "抱歉，傳送失敗，請稍後再試。",
    "Loading…": "載入中…",
    "Comments could not be loaded right now.": "目前無法載入留言。",
    "No answers yet. Be the first to share your view.": "還沒有人回答。歡迎第一個分享您的看法。",
    "No answers were shared for this question.": "這個問題沒有人回答。",
    "No comments yet. Start the conversation.": "還沒有留言。歡迎開啟對話。"
  },
  ja: {
    "Comments open soon. Check back shortly.": "コメント機能はまもなく公開します。しばらくしてからもう一度ご覧ください。",
    "Please take a moment and try again.": "少し待ってから、もう一度お試しください。",
    "Please enter a name of up to 60 characters.": "お名前を60文字以内で入力してください。",
    "Comments can be 2 to 2,000 characters.": "2文字以上、2,000文字以内で入力してください。",
    "Thanks! Please wait a minute before posting again.": "ありがとうございます。次の投稿まで1分ほどお待ちください。",
    "Sending…": "送信中…",
    "Thank you! Your comment will appear once it has been reviewed.": "ありがとうございます。コメントは確認後に掲載されます。",
    "Sorry, that didn't send. Please try again later.": "送信できませんでした。時間をおいてもう一度お試しください。",
    "Loading…": "読み込み中…",
    "Comments could not be loaded right now.": "現在、コメントを読み込めません。",
    "No answers yet. Be the first to share your view.": "まだ回答はありません。最初の回答をお寄せください。",
    "No answers were shared for this question.": "この質問への回答はありませんでした。",
    "No comments yet. Start the conversation.": "まだコメントはありません。最初のコメントをお寄せください。"
  }
};

const THEMES = {
  zh: {
    "Care and robots": "照護與機器人",
    "Ambient AI, monitoring and privacy": "環境 AI、監測與隱私",
    "Family, work and money": "家庭、工作與金錢",
    "Care workers": "照護人員",
    "Health and medicine": "健康與醫療",
    "Living in 2030": "2030 年的生活",
    "Dignity, loneliness and meaning": "尊嚴、孤獨與意義"
  },
  ja: {
    "Care and robots": "介護とロボット",
    "Ambient AI, monitoring and privacy": "アンビエントAI、見守り、プライバシー",
    "Family, work and money": "家族、仕事、お金",
    "Care workers": "介護職",
    "Health and medicine": "健康と医療",
    "Living in 2030": "2030年の暮らし",
    "Dignity, loneliness and meaning": "尊厳、孤独、生きがい"
  }
};

const QUESTION_TEXT = {
  zh: {
    q01: "如果能讓您繼續住在自己家裡，85 歲時您願意讓機器人協助洗澡或穿衣嗎？",
    q02: "有哪一項照護工作，是您永遠不希望交給機器的？",
    q03: "照護機器人可以對長者說「不」嗎？例如拒絕多給藥物。",
    q04: "照護機器人出錯時，該由誰負責：製造商、照護機構，還是家屬？",
    q05: "您會放心讓 AI 陪伴裝置在白天陪伴父母嗎？它要做到什麼，才能贏得您的信任？",
    q06: "為了長者的安全，居家監測（攝影機、動作感測器、語音）做到什麼程度是可以接受的？",
    q07: "如果感測器能提早幾天預警跌倒或生病，您願意隨時受到監測嗎？",
    q08: "誰應該看得到長者的健康資料：長者本人、家屬、醫師，還是保險公司？",
    q09: "即使家人不同意，長者是否應該有權關閉所有監測？",
    q10: "到了 2030 年，長者照護的費用應該主要由誰負擔：家庭、政府，還是雇主？",
    q11: "您願意搬回去和年邁的父母同住，或住得近一點嗎？需要什麼條件才做得到？",
    q12: "企業是否應該像提供育嬰假一樣，提供照顧父母的有薪假？",
    q13: "如果有一項服務能讓父母安全地在家終老，您每個月願意付多少錢？",
    q14: "要求下一代以更高的稅負來支應照護費用，公平嗎？",
    q15: "2030 年，我們該如何重視照護人員的價值：更高的薪資、更好的訓練、更高的社會地位，還是三者都要？",
    q16: "照護人力不足的國家，應該從國外招募更多人力、依靠科技，還是兩者並行？",
    q17: "如果機器人接手搬抬和清潔的工作，照護人員應該把時間花在什麼地方？",
    q18: "如果一項簡單的檢測能提早十年預測失智症，您會想知道結果嗎？",
    q19: "哪一項醫療突破最能改變您的老年生活：更好的關節、更好的記憶力、更好的聽力，還是其他？",
    q20: "健康地步入老年是否應該得到獎勵，例如較低的保險費？",
    q21: "2030 年如果您 80 歲，最想住在哪裡：自己家、和家人同住、照護社區，還是全新的地方？",
    q22: "2030 年，一位 85 歲長者美好的一天會是什麼樣子？",
    q23: "到 2030 年，日常生活最大的改變會是什麼？長者能一起享有這些改變嗎？",
    q24: "城市是否應該為高齡人口重新設計？您第一個想改變的是什麼？",
    q25: "85 歲時，您願意搭自動駕駛車去看醫生嗎？",
    q26: "您身邊的長者已經愛上哪些科技？又有哪些是他們拒絕使用的？",
    q27: "對長者來說，孤獨是比疾病更大的風險嗎？",
    q28: "機器能給人真正的陪伴嗎？還是只是看起來像陪伴？",
    q29: "無論身體多麼虛弱，有哪些事是每位長者都應該能自己決定的？",
    q30: "您希望自己的晚年擁有哪一樣東西，是祖父母那一代沒有的？"
  },
  ja: {
    q01: "住み慣れた家で暮らし続けられるなら、85歳のとき、入浴や着替えをロボットに手伝ってもらいたいですか？",
    q02: "絶対に機械に任せたくない介護の仕事をひとつ挙げるとしたら、何ですか？",
    q03: "介護ロボットが高齢者に「いいえ」と言うことは許されるべきでしょうか？たとえば、余分な薬を渡すのを断る場合です。",
    q04: "介護ロボットが間違いを起こしたとき、責任は誰にあるのでしょうか？メーカー、介護施設、それとも家族？",
    q05: "日中、親の話し相手をAIコンパニオンに任せられますか？信頼を得るには、何ができる必要がありますか？",
    q06: "高齢者の安全を守るために、家の中の見守り（カメラ、動作センサー、音声）はどこまで許されますか？",
    q07: "センサーが転倒や病気を数日前に知らせてくれるなら、常に見守られることを受け入れますか？",
    q08: "高齢者の健康データは誰が見るべきですか？本人、家族、医師、それとも保険会社？",
    q09: "家族が反対しても、高齢者本人がすべての見守りを止められるようにすべきでしょうか？",
    q10: "2030年、介護費用の大半を負担すべきなのは誰ですか？家族、政府、それとも雇用主？",
    q11: "高齢の親と再び同居したり、近くに引っ越したりしますか？何があれば可能になりますか？",
    q12: "企業は、育児休暇と同じように、親の介護のための有給休暇を用意すべきでしょうか？",
    q13: "親が自宅で安全に年を重ねられるサービスに、毎月いくらまで払えますか？",
    q14: "介護の財源として、次の世代に増税を求めるのは公平でしょうか？",
    q15: "2030年、介護職の価値をどう認めるべきでしょうか？賃金の引き上げ、研修の充実、社会的地位の向上、それともそのすべて？",
    q16: "介護人材が足りない国は、海外からの採用を増やすべきですか、テクノロジーに頼るべきですか、それとも両方ですか？",
    q17: "ロボットが抱え上げや掃除を担うようになったら、人間の介護職は何に時間を使うべきでしょうか？",
    q18: "簡単な検査で認知症を10年前に予測できるとしたら、結果を知りたいですか？",
    q19: "あなたの老後を最も大きく変える医療の進歩は何ですか？関節、記憶力、聴力の改善、それともほかの何か？",
    q20: "高齢になっても健康でいることには、保険料の割引などの見返りがあるべきでしょうか？",
    q21: "2030年に80歳だとしたら、どこで暮らしたいですか？自宅、家族と一緒、ケア付きコミュニティ、それとも新しい場所？",
    q22: "2030年、85歳の人にとっての「良い1日」とは、どんな日でしょうか？",
    q23: "2030年までに日常生活で最も大きく変わることは何でしょうか？高齢者もその変化の恩恵を受けられるでしょうか？",
    q24: "高齢化に合わせて都市を設計し直すべきでしょうか？最初に変えたいのは何ですか？",
    q25: "85歳のとき、自動運転車で病院に行きますか？",
    q26: "身近な高齢者がすでに気に入っている技術は何ですか？逆に、使いたがらないものは何ですか？",
    q27: "高齢者にとって、孤独は病気より大きなリスクでしょうか？",
    q28: "機械は本当の意味で寄り添えるのでしょうか？それとも、そう見えるだけでしょうか？",
    q29: "どんなに体が弱っても、すべての高齢者が自分で決められるべきことは何ですか？",
    q30: "祖父母の老後にはなかったもので、自分の老後にはほしいものをひとつ挙げてください。"
  }
};

const pageLang = document.documentElement.lang.toLowerCase();
const lang = pageLang.startsWith("zh") ? "zh" : pageLang.startsWith("ja") ? "ja" : "en";

// Date format for the page; undefined keeps the visitor's own locale on the English page.
export const LOCALE = { zh: "zh-TW", ja: "ja-JP" }[lang];
export const t = (text) => UI[lang]?.[text] ?? text;
export const localizeQuestion = (q) => ({
  ...q,
  theme: THEMES[lang]?.[q.theme] ?? q.theme,
  text: QUESTION_TEXT[lang]?.[q.id] ?? q.text
});
