import { auth, db } from "@/config/firebase";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  deleteUser,
} from "firebase/auth";

import { doc, setDoc } from "firebase/firestore";


export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  avatarUri: string | null;
  createdAt: number;
}


export const register = async (
  name: string,
  email: string,
  password: string,
) => {
  const cleanName = name.trim();
  const cleanEmail = email.trim().toLowerCase();

  const result = await createUserWithEmailAndPassword(
    auth,
    cleanEmail,
    password,
  );

  try {
    await updateProfile(result.user, {
      displayName: cleanName,
    });

    const user: UserProfile = {
      uid: result.user.uid,
      name: cleanName,
      email: cleanEmail,
      avatarUri: null,
      createdAt: Date.now(),
    };

    await setDoc(doc(db, "users", result.user.uid), user);

    return result.user;
  } catch (error) {
    await deleteUser(result.user).catch(() => {});
    throw error;
  }
};


export const login = async (email: string, password: string) => {
  const result = await signInWithEmailAndPassword(
    auth,
    email.trim().toLowerCase(),
    password,
  );

  return result.user;
};


export const logout = async () => {
  await signOut(auth);
};

export const getAuthErrorMessage = (error: unknown) => {
  const code =
    typeof error === "object" && error !== null && "code" in error
      ? String(error.code)
      : "";

  switch (code) {
    case "auth/invalid-credential":
    case "auth/wrong-password":
      return "Invalid email or password.";

    case "auth/user-not-found":
      return "No account found with this email.";

    case "auth/email-already-in-use":
      return "This email is already registered.";

    case "auth/weak-password":
      return "Password must contain at least 6 characters.";

    case "auth/invalid-email":
      return "Please enter a valid email address.";

    case "auth/network-request-failed":
      return "Check your internet connection.";

    default:
      return "Something went wrong. Please try again.";
  }
};
