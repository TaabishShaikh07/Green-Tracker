const admin = require('firebase-admin');
require('dotenv').config();

let db = null;
let storage = null;

try {
  const rawKey = process.env.FIREBASE_PRIVATE_KEY;
  const privateKey = rawKey 
    ? rawKey.replace(/\\n/g, '\n')
    : undefined;

  // Only try to initialize if we have a seemingly valid project ID and private key
  if (process.env.FIREBASE_PROJECT_ID && privateKey && privateKey.includes('BEGIN PRIVATE KEY')) {
    try {
      admin.initializeApp({
        credential: admin.credential.cert({
          projectId: process.env.FIREBASE_PROJECT_ID,
          clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
          privateKey: privateKey,
        }),
        storageBucket: process.env.FIREBASE_STORAGE_BUCKET
      });
      console.log('Firebase Admin Initialized');
      db = admin.firestore();
      storage = admin.storage();
    } catch (e) {
      console.error('Firebase Admin Initialization failed:', e.message);
      db = null;
      storage = null;
    }
  } else {
    console.warn('Firebase environment variables not found or invalid. Running in mockup mode.');
  }
} catch (error) {
  console.error('Firebase initialization error:', error.message);
}

module.exports = { admin, db, storage };
