const DAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const WEEKDAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

export const isHabitScheduledOnDate = (
  days: string[] | undefined,
  date: Date = new Date(),
): boolean => {
  if (days === undefined) {
    return true;
  }

  const weekday = WEEKDAYS[date.getDay()];

  return days.includes(weekday);
};

export const getDateKey = (date: Date = new Date()): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const shiftDays = (date: Date, amount: number): Date => {
  const newDate = new Date(date);
  newDate.setDate(newDate.getDate() + amount);
  return newDate;
};

export const getLast7Days = () => {
  const today = new Date();

  return Array.from({ length: 7 }, (_, index) => {
    const date = shiftDays(today, index - 6);

    return {
      key: getDateKey(date),
      label: DAY_LABELS[date.getDay()],
      dayNumber: String(date.getDate()),
      isToday: getDateKey(date) === getDateKey(today),
    };
  });
};

export const calculateCurrentStreak = (completedDates: string[]): number => {
  if (!completedDates || completedDates.length === 0) {
    return 0;
  }

  const completedSet = new Set(completedDates);
  const today = new Date();
  const todayKey = getDateKey(today);
  const yesterdayKey = getDateKey(shiftDays(today, -1));

  let currentDate: Date | null = completedSet.has(todayKey)
    ? today
    : completedSet.has(yesterdayKey)
      ? shiftDays(today, -1)
      : null;

  if (!currentDate) {
    return 0;
  }

  let streak = 0;

  while (completedSet.has(getDateKey(currentDate))) {
    streak++;
    currentDate = shiftDays(currentDate, -1);
  }

  return streak;
};

export const calculateBestStreak = (completedDates: string[]): number => {
  if (!completedDates || completedDates.length === 0) {
    return 0;
  }

  const uniqueDates = Array.from(new Set(completedDates)).sort();

  let bestStreak = 1;
  let currentStreak = 1;

  for (let i = 1; i < uniqueDates.length; i++) {
    const previousDate = new Date(`${uniqueDates[i - 1]}T00:00:00`);
    const currentDate = new Date(`${uniqueDates[i]}T00:00:00`);

    const difference =
      (Date.UTC(
        currentDate.getFullYear(),
        currentDate.getMonth(),
        currentDate.getDate(),
      ) -
        Date.UTC(
          previousDate.getFullYear(),
          previousDate.getMonth(),
          previousDate.getDate(),
        )) /
      (1000 * 60 * 60 * 24);

    if (difference === 1) {
      currentStreak++;
      bestStreak = Math.max(bestStreak, currentStreak);
    } else {
      currentStreak = 1;
    }
  }

  return bestStreak;
};

export const getTodayDate = () => {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

export const calculateStreak = (dates: string[]) => {
  if (dates.length === 0) {
    return 0;
  }

  const completedDates = [...dates].sort().reverse();

  const today = new Date();
  const yesterday = new Date();

  yesterday.setDate(today.getDate() - 1);

  const formDate = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  let currentDate = getTodayDate();

  if (!completedDates.includes(currentDate)) {
    currentDate = formDate(yesterday);
  }

  if (!completedDates.includes(currentDate)) {
    return 0;
  }

  let streak = 0;

  while (completedDates.includes(currentDate)) {
    streak++;

    const date = new Date(`${currentDate}T00:00:00`);
    date.setDate(date.getDate() - 1);

    currentDate = formDate(date);
  }

  return streak;
};
