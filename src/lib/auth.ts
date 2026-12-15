import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  User,
  sendPasswordResetEmail,
  updateProfile,
} from "firebase/auth";
import { getFirebaseServices } from "./firebase";
import { doc, setDoc, getDoc } from "firebase/firestore";

export interface AuthUser {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
}

/**
 * Register a new user with email and password
 */
export async function registerUser(
  email: string,
  password: string,
  displayName?: string
): Promise<AuthUser> {
  try {
    const { auth, db } = getFirebaseServices();
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );
    const user = userCredential.user;

    // Update display name if provided
    if (displayName) {
      await updateProfile(user, { displayName });
    }

    // Create user document in Firestore
    await setDoc(doc(db, "users", user.uid), {
      uid: user.uid,
      email: user.email,
      displayName: displayName || null,
      photoURL: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });

    return {
      uid: user.uid,
      email: user.email,
      displayName: user.displayName,
      photoURL: user.photoURL,
    };
  } catch (error: any) {
    throw new Error(error.message || "Failed to register user");
  }
}

/**
 * Login user with email and password
 */
export async function loginUser(email: string, password: string): Promise<AuthUser> {
  try {
    const { auth } = getFirebaseServices();
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    return {
      uid: user.uid,
      email: user.email,
      displayName: user.displayName,
      photoURL: user.photoURL,
    };
  } catch (error: any) {
    throw new Error(error.message || "Failed to login user");
  }
}

/**
 * Logout the current user
 */
export async function logoutUser(): Promise<void> {
  try {
    const { auth } = getFirebaseServices();
    await signOut(auth);
  } catch (error: any) {
    throw new Error(error.message || "Failed to logout user");
  }
}

/**
 * Get the current authenticated user
 */
export function getCurrentUser(): User | null {
  if (typeof window === "undefined") return null;
  return getFirebaseServices().auth.currentUser;
}

/**
 * Listen to auth state changes
 */
export function onAuthChange(callback: (user: AuthUser | null) => void) {
  if (typeof window === "undefined") {
    callback(null);
    return () => {};
  }

  const { auth } = getFirebaseServices();
  return onAuthStateChanged(auth, async (user) => {
    if (user) {
      callback({
        uid: user.uid,
        email: user.email,
        displayName: user.displayName,
        photoURL: user.photoURL,
      });
    } else {
      callback(null);
    }
  });
}

/**
 * Get user data from Firestore
 */
export async function getUserData(uid: string) {
  try {
    const { db } = getFirebaseServices();
    const userDoc = await getDoc(doc(db, "users", uid));
    if (userDoc.exists()) {
      return userDoc.data();
    }
    return null;
  } catch (error: any) {
    throw new Error(error.message || "Failed to fetch user data");
  }
}

/**
 * Update user data in Firestore
 */
export async function updateUserData(uid: string, data: Record<string, any>) {
  try {
    const { db } = getFirebaseServices();
    await setDoc(
      doc(db, "users", uid),
      { ...data, updatedAt: new Date().toISOString() },
      { merge: true }
    );
  } catch (error: any) {
    throw new Error(error.message || "Failed to update user data");
  }
}

/**
 * Send password reset email
 */
export async function resetPassword(email: string): Promise<void> {
  try {
    const { auth } = getFirebaseServices();
    await sendPasswordResetEmail(auth, email);
  } catch (error: any) {
    throw new Error(error.message || "Failed to send password reset email");
  }
}
