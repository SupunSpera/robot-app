import { initializeApp, getApps } from 'firebase/app';
import { getDatabase } from 'firebase/database';
import Constants from 'expo-constants';

type FirebaseConfig = {
  apiKey: string;
  authDomain: string;
  databaseURL: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
};

function getExpoExtra(): any {
  // Expo can provide config via different fields depending on runtime (Expo Go / dev client / production).
  const anyConstants = Constants as any;
  return (
    Constants.expoConfig?.extra ??
    anyConstants?.manifest?.extra ??
    anyConstants?.manifest2?.extra ??
    {}
  );
}

function getFirebaseConfig(): FirebaseConfig {
  const extra = getExpoExtra();
  const fromExtra = extra?.firebase ?? {};

  const fromEnv = {
    apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
    databaseURL: process.env.EXPO_PUBLIC_FIREBASE_DATABASE_URL,
    projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
  };

  // Prefer env if provided (good for CI / EAS secrets), otherwise fallback to app.json extra.firebase.
  const cfg = {
    apiKey: fromEnv.apiKey ?? fromExtra.apiKey,
    authDomain: fromEnv.authDomain ?? fromExtra.authDomain,
    databaseURL: fromEnv.databaseURL ?? fromExtra.databaseURL,
    projectId: fromEnv.projectId ?? fromExtra.projectId,
    storageBucket: fromEnv.storageBucket ?? fromExtra.storageBucket,
    messagingSenderId: fromEnv.messagingSenderId ?? fromExtra.messagingSenderId,
    appId: fromEnv.appId ?? fromExtra.appId,
  };

  const missing = Object.entries(cfg)
    .filter(([, v]) => !v || v === 'REPLACE_ME')
    .map(([k]) => k);

  if (missing.length) {
    throw new Error(
      `Missing Firebase config fields: ${missing.join(
        ', '
      )}. Set them in app.json (expo.extra.firebase) or via EXPO_PUBLIC_FIREBASE_* env vars, then fully restart the Expo dev server.`
    );
  }

  return cfg as FirebaseConfig;
}

export function getFirebaseApp() {
  const firebaseConfig = getFirebaseConfig();
  if (!getApps().length) {
    initializeApp(firebaseConfig);
  }
  return getApps()[0]!;
}

export function getFirebaseDatabase() {
  return getDatabase(getFirebaseApp());
}

