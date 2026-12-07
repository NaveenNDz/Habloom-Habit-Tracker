import { useContext } from "react";

import { HabitContext } from "@/context/habitContext";

export const useHabits = () => {

  const context = useContext(HabitContext);

  if (!context) {
    throw new Error("useHabits must be used inside HabitProvider");
  }

  return context;
};
