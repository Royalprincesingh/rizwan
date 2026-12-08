import { initializeApp, getApps, getApp, type FirebaseApp } from 'firebase/app';
import { getFirestore, type Firestore } from 'firebase/firestore';
import { getStorage, type FirebaseStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || '',
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || '',
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || 'hotel-riwaaz-inn',
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || '',
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '',
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || '',
};

let clientApp: FirebaseApp | null = null;
let clientDb: Firestore | null = null;
let clientStorage: FirebaseStorage | null = null;

export function getClientFirebaseApp(): FirebaseApp | null {
  if (typeof window === 'undefined') return null;
  if (!clientApp) {
    if (getApps().length > 0) {
      clientApp = getApp();
    } else if (firebaseConfig.apiKey) {
      clientApp = initializeApp(firebaseConfig);
    }
  }
  return clientApp;
}

export function getClientFirestore(): Firestore | null {
  const app = getClientFirebaseApp();
  if (!app) return null;
  if (!clientDb) {
    clientDb = getFirestore(app);
  }
  return clientDb;
}

export function getClientStorage(): FirebaseStorage | null {
  const app = getClientFirebaseApp();
  if (!app) return null;
  if (!clientStorage) {
    clientStorage = getStorage(app);
  }
  return clientStorage;
}
