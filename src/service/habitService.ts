import { db } from "@/config/firebase";

import {
  addDoc,
  collection,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
  query,
  where,
  arrayUnion,
  arrayRemove,
} from "firebase/firestore";

export interface Habit {
  id: string;
  userId: string;
  title: string;
  description: string;
  category: string;
  color: string;
  icon: string;
  completedDates: string[];
  createdAt: number;
  updatedAt: number;
  reminderTime: string | null;
  notificationId: string | null;
}

export interface HabitInput {
  title: string;
  description: string;
  category: string;
  color: string;
  icon: string;
}

const habitCollection = collection(db, "habits");

export const getHabits = async (userId: string) => {
  const habitQuery = query(habitCollection, where("userId", "==", userId));

  const result = await getDocs(habitQuery);

  const habits = result.docs.map((item) => ({
    id: item.id,
    ...item.data(),
  })) as Habit[];

  return habits.sort((a, b) => b.createdAt - a.createdAt);
};

export const addHabit = async (userId: string, input: HabitInput) => {
  const now = Date.now();

  const habit = {
    userId,
    title: input.title.trim(),
    description: input.description.trim(),
    category: input.category,
    color: input.color,
    icon: input.icon,
    completedDates: [],
    createdAt: now,
    updatedAt: now,
  };

  const result = await addDoc(habitCollection, habit);

  return {
    id: result.id,
    ...habit,
  };
};

export const updateHabit = async (habitId: string, input: HabitInput) => {
  await updateDoc(doc(db, "habits", habitId), {
    ...input,
    title: input.title.trim(),
    description: input.description.trim(),
    updatedAt: Date.now(),
  });
};

export const deleteHabit = async (habitId: string) => {
  await deleteDoc(doc(db, "habits", habitId));
};

export const toggleHabit = async (
  habitId: string,
  date: string,
  isCompleted: boolean,
) => {
  const habitRef = doc(db, "habits", habitId);

  if (isCompleted) {
    await updateDoc(habitRef, {
      completeDates: arrayUnion(date),
      updatedAt: Date.now(),
    });
  }
};
