import { auth, db } from "@/config/firebase";
import {
    createUserWithEmailAndPassword,
    deleteUser,
    signInWithEmailAndPassword,
    signOut,
    updateProfile,
} from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  avatarUri?: string | null;
  createdAt?: number;
}

export const register = async (
  name: string,
  email: string,
  password: string,
) => {
  const cleanName = name.trim();
  const cleanEmail = email.trim().toLowerCase();

  const res = await createUserWithEmailAndPassword(auth, cleanEmail, password);

  try {
    await updateProfile(res.user, { displayName: cleanName });

    const profile: UserProfile = {
      uid: res.user.uid,
      name: cleanName,
      email: cleanEmail,
      avatarUri: null,
      createdAt: Date.now(),
    };

    await setDoc(doc(db, "users", res.user.uid), profile);
    return res.user;
  } catch (err) {
    try {
      await deleteUser(res.user);
    } catch {}
    throw err;
  }
};

export const login = async (email: string, password: string) => {
  const res = await signInWithEmailAndPassword(
    auth,
    email.trim().toLowerCase(),
    password,
  );
  return res.user;
};

export const logout = async () => {
  await signOut(auth);
};

export const getAuthErrorMessage = (error: unknown): string => {
  const code = (error as { code?: string })?.code;

  switch (code) {
    case "auth/invalid-credential":
    case "auth/wrong-password":
      return "Invalid email or password.";
    case "auth/user-not-found":
      return "No account found with this email.";
    case "auth/email-already-in-use":
      return "An account with this email already exists.";
    case "auth/weak-password":
      return "Password must be at least 6 characters.";
    case "auth/invalid-email":
      return "Please enter a valid email address.";
    case "auth/network-request-failed":
      return "Network error. Check your internet connection.";
    default:
      return "Authentication failed. Please try again.";
  }
};
