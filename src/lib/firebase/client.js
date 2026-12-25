// Firebase client SDK: used only in the browser for the sign-in step.
import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const config = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

const app = getApps().length ? getApp() : initializeApp(config);

export const auth = getAuth(app);

// // Firebase client SDK: used only in the browser for the sign-in step.
// import { getApp, getApps, initializeApp } from "firebase/app";
// import { getAuth } from "firebase/auth";

// let auth;

// export function getFirebaseAuth() {
//   if (auth) return auth;

//   const config = {
//     apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
//     authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
//     projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
//     appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
//   };
//   const missing = Object.entries(config)
//     .filter(([, value]) => typeof value !== "string" || !value.trim())
//     .map(([key]) => `NEXT_PUBLIC_FIREBASE_${key.replace(/[A-Z]/g, (letter) => `_${letter}`).toUpperCase()}`);

//   if (missing.length) {
//     const error = new Error(`Missing Firebase client environment variables: ${missing.join(", ")}`);
//     error.code = "firebase/client-missing-config";
//     throw error;
//   }

//   const app = getApps().length ? getApp() : initializeApp(config);
//   auth = getAuth(app);
//   return auth;
// }
