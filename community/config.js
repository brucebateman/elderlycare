// Community settings for ElderlyCare.io comments and Question of the Day.
// Fill in firebaseConfig from Firebase console > Project settings > Your apps > Web app.
// These values are public by design; access is controlled by firebase/firestore.rules.
// Until apiKey is filled in, the comment forms show a "coming soon" notice instead.
export const firebaseConfig = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};

// The first day of the Question of the Day rotation (UTC). Question 1 shows on this date,
// question 2 the next day, and so on; after the last question the list starts again.
export const QUESTION_START_DATE = "2026-12-07";

// Firebase JS SDK version loaded from Google's CDN. Verify it at
// https://firebase.google.com/support/release-notes/js before changing.
export const FIREBASE_SDK_VERSION = "10.12.2";
