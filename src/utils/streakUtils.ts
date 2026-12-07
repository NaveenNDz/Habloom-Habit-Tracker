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
