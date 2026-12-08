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
  days: string[];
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
  days: string[];
}

const habitCollection = collection(db, "habits");


export const getHabits = async (userId: string): Promise<Habit[]> => {
  const habitQuery = query(
    habitCollection,
    where("userId", "==", userId),
  );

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
    reminderTime: input.reminderTime ?? null,
    notificationId: null,
    days: input.days,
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
  const updatedData: Record<string, unknown> = {
    updatedAt: Date.now(),
  };

  if (updates.title !== undefined) {
    updatedData.title = updates.title.trim();
  }

  if (updates.description !== undefined) {
    updatedData.description = updates.description.trim();
  }

  if (updates.category !== undefined) {
    updatedData.category = updates.category;
  }

  if (updates.color !== undefined) {
    updatedData.color = updates.color;
  }

  if (updates.icon !== undefined) {
    updatedData.icon = updates.icon;
  }

  if (updates.days !== undefined) {
    updatedData.days = updates.days;
  }

  if (updates.reminderTime !== undefined) {
    updatedData.reminderTime = updates.reminderTime;
  }

  if (updates.notificationId !== undefined) {
    updatedData.notificationId = updates.notificationId;
  }

  await updateDoc(doc(db, "habits", habitId), updatedData);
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

  await updateDoc(habitRef, {
    completedDates: isCompleted
      ? arrayUnion(date)
      : arrayRemove(date),
    updatedAt: Date.now(),
  });
};
