# Comments and Question of the Day

Two sections on the home page (English, Chinese and Japanese) let visitors take part:

- **Question of the day** (`#daily`): one question per day from `community/questions.js`, in order, then the list repeats. The rotation starts on `QUESTION_START_DATE` in `community/config.js` and changes at midnight UTC. The last 7 questions are listed under "Recent questions" with their answers.
- **Join the conversation** (`#talk`): general comments about the site.

The site is static (GitHub Pages), so comments are stored in Google Firebase (Firestore). Every comment is saved as `pending` and stays hidden until it is approved at **/admin/**.

## Spam protection

- Nothing appears publicly until approved (Firestore rules only return `approved` comments to the public).
- Hidden "honeypot" field, a minimum time before a form can be sent, and a one-minute cooldown per browser.
- Server-side limits in `firebase/firestore.rules`: name up to 60 characters, comment 2 to 2,000, only known fields, status must start as `pending`.
- Visitor text is always rendered as plain text, never HTML.
- Optional later: Firebase App Check with reCAPTCHA for stronger bot blocking.

## One-time setup (about 20 minutes)

Console menu names change over time; if a step doesn't match what you see, check the Firebase docs.

1. Create a project at https://console.firebase.google.com (the free Spark plan should be enough for a site this size; verify current quotas on Firebase's pricing page).
2. **Build > Firestore Database**: create a database in production mode.
3. **Build > Authentication > Sign-in method**: enable Google. Under **Settings > Authorized domains**, add `www.elderlycare.io` and `elderlycare.io`.
4. **Project settings > Your apps**: add a Web app and copy its config values into `community/config.js`.
5. Deploy the site, open https://www.elderlycare.io/admin/, sign in with Google, and copy the UID it shows.
6. Put that UID in place of `REPLACE_WITH_ADMIN_UID` in `firebase/firestore.rules`.
7. Deploy rules and indexes with the Firebase CLI from the `firebase/` folder:
   `npx firebase-tools login`, then `npx firebase-tools deploy --only firestore --project YOUR_PROJECT_ID`.
   (Alternatively, paste the rules into the console's Rules tab; indexes are listed in `firestore.indexes.json`, and the browser console prints a link to create any missing index.)
8. Set `QUESTION_START_DATE` in `community/config.js` to the launch date.

## Editing questions

Edit `community/questions.js`. Keep existing ids unchanged once live (answers are stored by id). Add new questions at the end with the next id.

The Chinese and Japanese versions are in `community/i18n.js`, keyed by the same ids. When you reword or add an English question, update them there too; a question with no translation shows in English. Answers are shared across languages, so visitors to any version see every approved answer to that question in the language it was written.
