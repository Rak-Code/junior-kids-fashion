// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, setPersistence, browserLocalPersistence } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import type { Auth } from "firebase/auth";
import type { Firestore } from "firebase/firestore";
import type { FirebaseStorage } from "firebase/storage";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAh9VEB4decbVNEKhqAha1AZ_Hg2LiJ88U",
  authDomain: "junior-kids-fashion-week.firebaseapp.com",
  projectId: "junior-kids-fashion-week",
  storageBucket: "junior-kids-fashion-week.firebasestorage.app",
  messagingSenderId: "668018729695",
  appId: "1:668018729695:web:5bc3f3953c3dd69e4abf6a",
  measurementId: "G-5FHB9HPFJY"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

type FirebaseServices = {
  auth: Auth;
  db: Firestore;
  storage: FirebaseStorage;
};

let services: FirebaseServices | undefined;

/** Initialize browser-only Firebase services on demand, never during SSR. */
export function getFirebaseServices(): FirebaseServices {
  if (typeof window === "undefined") {
    throw new Error("Firebase client services are unavailable during server rendering");
  }

  if (!services) {
    const auth = getAuth(app);
    services = {
      auth,
      db: getFirestore(app),
      storage: getStorage(app),
    };

    setPersistence(auth, browserLocalPersistence).catch((error: unknown) => {
      console.error("Error setting persistence:", error);
    });
  }

  return services;
}

// Initialize Analytics only on client side
let analytics: any = null;
if (typeof window !== "undefined") {
  import("firebase/analytics").then((module) => {
    analytics = module.getAnalytics(app);
  }).catch(() => {
    console.warn("Analytics not available in this environment");
  });
}

export { app, analytics };
