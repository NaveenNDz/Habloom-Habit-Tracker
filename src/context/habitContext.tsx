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

export const HabitProvider = ({ children }: { children: ReactNode }) => {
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
      throw new Error("Please login first.");
    }

    const newHabit = await addHabit(user.uid, input);

    setHabits((previous) => [newHabit, ...previous]);
  };

  const editHabit = async (id: string, input: HabitInput) => {
    await updateHabit(id, input);

    setHabits((previous) =>
      previous.map((habit) =>
        habit.id === id ? { ...habit, ...input, updatedAt: Date.now() } : habit,
      ),
    );
  };

  const removeHabit = async (id: string) => {
    await deleteHabit(id);

    setHabits((previous) => previous.filter((habit) => habit.id !== id));
  };

  const completeHabit = async (habit: Habit) => {

    const today = getTodayDate();

    const isCompleted = habit.completedDates.includes(today);

    const updatedDates = isCompleted
    ? habit.completedDates.filter((date)=> date !== today)
    :[...habit.completedDates, today];

    setHabits((previous) =>
      previous.map((item) =>
        item.id === habit.id
          ? { ...item, completedDates: updatedDates }
          : item
      )
    );

    try{

    }catch(error){
        setHabits((previous) =>
        previous.map((item) =>
          item.id === habit.id ? habit : item
        )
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
        completeHabit
    }}
    >
        {children}
    </HabitContext.Provider>
  );
}
