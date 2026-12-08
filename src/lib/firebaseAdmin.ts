import { getApps, initializeApp, cert, type App } from 'firebase-admin/app';
import { getFirestore, type Firestore } from 'firebase-admin/firestore';
import { getStorage, type Storage } from 'firebase-admin/storage';

let firestoreDb: Firestore | null = null;
let storageBucket: ReturnType<Storage['bucket']> | null = null;

export function isFirebaseConfigured(): boolean {
  if (process.env.GOOGLE_APPLICATION_CREDENTIALS) return true;
  if (process.env.FIREBASE_CONFIG) return true;
  if (
    process.env.FIREBASE_PROJECT_ID &&
    process.env.FIREBASE_CLIENT_EMAIL &&
    process.env.FIREBASE_PRIVATE_KEY
  )
    return true;
  if (process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID) return true;
  return false;
}

export function getFirebaseAdminApp(): App | null {
  const apps = getApps();
  if (apps.length > 0 && apps[0]) {
    return apps[0];
  }

  try {
    const projectId =
      process.env.FIREBASE_PROJECT_ID ||
      process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ||
      process.env.GCLOUD_PROJECT;

    const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
    let privateKey = process.env.FIREBASE_PRIVATE_KEY;

    if (privateKey) {
      privateKey = privateKey.replace(/\\n/g, '\n');
    }

    const storageBucketName =
      process.env.FIREBASE_STORAGE_BUCKET ||
      process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET ||
      (projectId ? `${projectId}.appspot.com` : undefined);

    if (projectId && clientEmail && privateKey) {
      return initializeApp({
        credential: cert({
          projectId,
          clientEmail,
          privateKey,
        }),
        storageBucket: storageBucketName,
      });
    }

    // If running in GCP/Firebase environment or GOOGLE_APPLICATION_CREDENTIALS is set
    if (process.env.GOOGLE_APPLICATION_CREDENTIALS || process.env.FIREBASE_CONFIG) {
      return initializeApp({
        projectId: projectId || undefined,
        storageBucket: storageBucketName,
      });
    }
  } catch (err) {
    console.warn(
      'Firebase Admin SDK initialization skipped (no credentials provided yet):',
      err instanceof Error ? err.message : err
    );
  }

  return null;
}

export function getFirestoreDb(): Firestore | null {
  if (firestoreDb) return firestoreDb;
  const adminApp = getFirebaseAdminApp();
  if (adminApp) {
    try {
      firestoreDb = getFirestore(adminApp);
      return firestoreDb;
    } catch (err) {
      console.warn('Firestore initialization warning:', err);
    }
  }
  return null;
}

export function getFirebaseStorageBucket(): ReturnType<Storage['bucket']> | null {
  if (storageBucket) return storageBucket;
  const adminApp = getFirebaseAdminApp();
  if (adminApp) {
    try {
      const storage = getStorage(adminApp);
      storageBucket = storage.bucket();
      return storageBucket;
    } catch (err) {
      console.warn('Firebase Storage bucket initialization warning:', err);
    }
  }
  return null;
}
