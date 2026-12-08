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
  reminderTime: string | null;
  notificationId: string | null;
  createdAt: number;
  updatedAt: number;
}

export interface HabitInput {
  title: string;
  description: string;
  category: string;
  color: string;
  icon: string;
  reminderTime?: string | null;
  notificationId?: string | null;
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

export const addHabit = async (
  userId: string,
  input: HabitInput,
  notificationId: string | null = null,
): Promise<Habit> => {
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
    reminderTime: input.reminderTime || null,
    notificationId: notificationId || null,
  };

  const result = await addDoc(habitCollection, habit);

  return {
    id: result.id,
    ...habit,
  };
};

export const updateHabit = async (
  habitId: string,
  updates: Partial<HabitInput> & {
    notificationId?: string | null;
  },
): Promise<void> => {
  await updateDoc(doc(db, "habits", habitId), {
    ...updates,
    ...(updates.title !== undefined && {
      title: updates.title.trim(),
    }),
    ...(updates.description !== undefined && {
      description: updates.description.trim(),
    }),
    updatedAt: Date.now(),
    ...(updates.reminderTime !== undefined && {
      reminderTime: updates.reminderTime || null,
    }),
    notificationId: updates.notificationId ?? null,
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
