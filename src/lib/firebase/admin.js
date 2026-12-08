// Firebase Admin SDK: server only. Verifies tokens, manages sessions and reads/writes Firestore.
import "server-only";
import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";

let app;

function getAdminApp() {
  if (app) return app;

  app = getApps()[0];
  if (app) return app;

  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_PRIVATE_KEY;
  const missing = [
    !projectId && "FIREBASE_PROJECT_ID",
    !clientEmail && "FIREBASE_CLIENT_EMAIL",
    !privateKey && "FIREBASE_PRIVATE_KEY",
  ].filter(Boolean);

  if (missing.length) {
    const error = new Error(`Missing Firebase Admin environment variables: ${missing.join(", ")}`);
    error.code = "firebase-admin/missing-config";
    throw error;
  }

  app = initializeApp({
    credential: cert({
      projectId,
      clientEmail,
      privateKey: privateKey.replace(/\\n/g, "\n"),
    }),
  });
  return app;
}

function lazyService(getService) {
  return new Proxy(Object.create(null), {
    get(_target, property) {
      const service = getService();
      const value = Reflect.get(service, property, service);
      return typeof value === "function" ? value.bind(service) : value;
    },
  });
}

export const adminAuth = lazyService(() => getAuth(getAdminApp()));
export const adminDb = lazyService(() => getFirestore(getAdminApp()));
