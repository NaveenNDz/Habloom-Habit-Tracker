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

export const calculateCurrentStreak = (
  completedDates: string[],
  days?: string[],
): number => {
  if (!completedDates || completedDates.length === 0) {
    return 0;
  }

  const completedSet = new Set(completedDates);
  const today = new Date();
  const todayKey = getDateKey(today);

  let currentDate = today;

  if (isHabitScheduledOnDate(days, today) && !completedSet.has(todayKey)) {
    currentDate = shiftDays(today, -1);
  }

  const earliestDate = [...completedDates].sort()[0];
  let streak = 0;

  while (getDateKey(currentDate) >= earliestDate) {
    if (isHabitScheduledOnDate(days, currentDate)) {
      const dateKey = getDateKey(currentDate);

      if (!completedSet.has(dateKey)) {
        break;
      }

      streak++;
    }
    currentDate = shiftDays(currentDate, -1);
  }

  return streak;
};

export const calculateBestStreak = (
  completedDates: string[],
  days?: string[],
): number => {
  if(!completedDates || completedDates.length === 0){
    return 0;
  }

  const completedSet = new Set(completedDates);
  const sortedDates = [...completedSet].sort();

  const firstDate = new Date(`${sortedDates[0]}T00:00:00`);
  const lastDate = new Date(`${sortedDates[sortedDates.length - 1]}T00:00:00`,)

  let currentStreak = 0;
  let bestStreak = 0;
  let currentDate = firstDate;

  while(getDateKey(currentDate) <= getDateKey(lastDate)){
    if(isHabitScheduledOnDate(days, currentDate)){
      const dateKey = getDateKey(currentDate);

      if(completedSet.has(dateKey)){
        currentStreak++;
        bestStreak = Math.max(bestStreak, currentStreak);
      }else{
        currentStreak = 0;
      }
    }

    currentDate = shiftDays(currentDate, 1);
  }
  return bestStreak;
}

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
