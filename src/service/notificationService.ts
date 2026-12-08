import * as Notifications from "expo-notifications";
import { Platform } from "react-native";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

const WEEKDAY_NUMBERS: Record<string, number> = {
  Sunday: 1,
  Monday: 2,
  Tuesday: 3,
  Wednesday: 4,
  Thursday: 5,
  Friday: 6,
  Saturday: 7,
};

export const isValidReminderTime = (time: string): boolean => {
  return /^([01]\d|2[0-3]):([0-5]\d)$/.test(time);
};

export const scheduleHabitReminder = async (
  habitId: string,
  habitTitle: string,
  reminderTime: string,
  days: string[],
): Promise<string[]> => {
  if (
    Platform.OS === "web" ||
    !isValidReminderTime(reminderTime) ||
    !days ||
    days.length === 0
  ) {
    return [];
  }

  let notificationIds: string[] = [];

  try {
    const permission = await Notifications.getPermissionsAsync();

    let status = permission.status;

    if (status !== "granted") {
      const requested = await Notifications.requestPermissionsAsync();
      status = requested.status;
    }

    if (status !== "granted") {
      console.log("Notification permission denied");
      return [];
    }

    const [hour, minute] = reminderTime.split(":").map(Number);

   
    const weekdayNumbers = [
      ...new Set(
        days
          .map((day) => WEEKDAY_NUMBERS[day])
          .filter((day): day is number => day !== undefined),
      ),
    ];

  
    for (const weekday of weekdayNumbers) {
      const notificationId =
        await Notifications.scheduleNotificationAsync({
          content: {
            title: "Habloom reminder",
            body: `Time for: ${habitTitle}`,
            sound: "default",
            data: { habitId },
          },
          trigger: {
            type: Notifications.SchedulableTriggerInputTypes.WEEKLY,
            weekday,
            hour,
            minute,
          },
        });

      notificationIds.push(notificationId);
    }

    console.log("Notifications scheduled:", notificationIds);

    return notificationIds;
  } catch (error) {
    console.log("Notification scheduling failed:", error);

    // Cancel any reminders already scheduled if a later one fails.
    await cancelHabitReminder(notificationIds);

    return [];
  }
};

export const cancelHabitReminder = async (
  notificationIds?: string | string[] | null,
): Promise<void> => {
  if (!notificationIds || Platform.OS === "web") {
    return;
  }

  const ids = Array.isArray(notificationIds)
    ? notificationIds
    : [notificationIds];

  for (const id of ids) {
    try {
      await Notifications.cancelScheduledNotificationAsync(id);
      console.log("Notification cancelled:", id);
    } catch (error) {
      console.log("Notification cancellation failed:", error);
    }
  }
};
