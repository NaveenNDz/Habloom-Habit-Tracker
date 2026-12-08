import { createContext, useEffect, useState, ReactNode } from "react";

import { useAuth } from "@/hook/useAuth";

import {
  Habit,
  HabitInput,
  getHabits,
  addHabit,
  updateHabit,
  deleteHabit,
  toggleHabit,
} from "@/service/habitService";

import { getTodayDate } from "@/utils/streakUtils";

import {
  cancelHabitReminder,
  scheduleHabitReminder,
} from "@/service/notificationService";

interface HabitContextType {
  habits: Habit[];
  loading: boolean;
  error: string;
  refreshHabits: () => Promise<void>;
  createHabit: (input: HabitInput) => Promise<void>;
  editHabit: (id: string, input: HabitInput) => Promise<void>;
  removeHabit: (id: string) => Promise<void>;
  completeHabit: (habit: Habit) => Promise<void>;
}

export const HabitContext = createContext<HabitContextType | null>(null);

export const HabitProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const { user } = useAuth();

  const [habits, setHabits] = useState<Habit[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const refreshHabits = async () => {
    if (!user) {
      setHabits([]);
      return;
    }

    try {
      setLoading(true);
      setError("");

      const data = await getHabits(user.uid);
      setHabits(data);
    } catch (error) {
      setError("Unable to load habits. Check your connection.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshHabits();
  }, [user?.uid]);

  const createHabit = async (input: HabitInput) => {
    if (!user) {
      throw new Error("You must be logged in.");
    }

    const createdHabit = await addHabit(user.uid, {
      ...input,
      reminderTime: input.reminderTime ?? null,
    });

    let notificationIds: string[] = [];

    if (input.reminderTime) {
      notificationIds = await scheduleHabitReminder(
        createdHabit.id,
        createdHabit.title,
        input.reminderTime,
        input.days,
      );
    }

    try {
      if (notificationIds.length > 0) {
        await updateHabit(createdHabit.id, {
          notificationIds,
        });
      }

      setHabits((previous) => [
        {
          ...createdHabit,
          notificationIds,
        },
        ...previous,
      ]);
    } catch (error) {
      await cancelHabitReminder(notificationIds);
      throw error;
    }
  };

  const editHabit = async (
    habitId: string,
    input: HabitInput,
  ) => {
    const existingHabit = habits.find(
      (habit) => habit.id === habitId,
    );

    if (!existingHabit) {
      throw new Error("Habit not found.");
    }

    let newNotificationIds: string[] = [];

    if (input.reminderTime) {
      newNotificationIds = await scheduleHabitReminder(
        habitId,
        input.title,
        input.reminderTime,
        input.days,
      );
    }

    try {
      await updateHabit(habitId, {
        ...input,
        reminderTime: input.reminderTime ?? null,
        notificationIds: newNotificationIds,
      });
    } catch (error) {
      await cancelHabitReminder(newNotificationIds);
      throw error;
    }
    await cancelHabitReminder(
      existingHabit.notificationIds || existingHabit.notificationId,
    );

    setHabits((previous) =>
      previous.map((habit) =>
        habit.id === habitId
          ? {
              ...habit,
              ...input,
              reminderTime: input.reminderTime ?? null,
              notificationIds: newNotificationIds,
            }
          : habit,
      ),
    );
  };

  const removeHabit = async (habitId: string) => {
    const existingHabit = habits.find(
      (habit) => habit.id === habitId,
    );

    await deleteHabit(habitId);

    setHabits((previous) =>
      previous.filter((habit) => habit.id !== habitId),
    );

    if (existingHabit) {
      await cancelHabitReminder(
        existingHabit.notificationIds || existingHabit.notificationId,
      );
    }
  };

  const completeHabit = async (habit: Habit) => {
    const today = getTodayDate();

    const isCompleted = (habit.completedDates || []).includes(today);

    const updatedDates = isCompleted
      ? habit.completedDates.filter((date) => date !== today)
      : [...habit.completedDates, today];

    setHabits((previous) =>
      previous.map((item) =>
        item.id === habit.id
          ? { ...item, completedDates: updatedDates }
          : item,
      ),
    );

    try {
      await toggleHabit(habit.id, today, !isCompleted);
    } catch (error) {
      setHabits((previous) =>
        previous.map((item) =>
          item.id === habit.id ? habit : item,
        ),
      );

      setError("Unable to update habit. Please try again.");
    }
  };

  return (
    <HabitContext.Provider
      value={{
        habits,
        loading,
        error,
        refreshHabits,
        createHabit,
        editHabit,
        removeHabit,
        completeHabit,
      }}
    >
      {children}
    </HabitContext.Provider>
  );
};
