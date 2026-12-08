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

export const isValidReminderTime = (time: string): boolean => {
  return /^([01]\d|2[0-3]):([0-5]\d)$/.test(time);
};

export const scheduleHabitReminder = async (
  habitId: string,
  habitTitle: string,
  reminderTime: string,
): Promise<string | null> => {
  if (Platform.OS === "web" || !isValidReminderTime(reminderTime)) {
    return null;
  }

  try {
    // Request notification permission
    const permission = await Notifications.getPermissionsAsync();

    let status = permission.status;

    if (status !== "granted") {
      const requested = await Notifications.requestPermissionsAsync();
      status = requested.status;
    }

    if (status !== "granted") {
      console.log("Notification permission denied");
      return null;
    }

    const [hour, minute] = reminderTime.split(":").map(Number);

    // Schedule a daily local notification
    const notificationId = await Notifications.scheduleNotificationAsync({
      content: {
        title: "Habloom reminder",
        body: `Time for: ${habitTitle}`,
        sound: "default",
        data: { habitId },
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DAILY,
        hour,
        minute,
      },
    });

    console.log("Notification scheduled:", notificationId);

    return notificationId;
  } catch (error) {
    console.log("Notification scheduling failed:", error);
    return null;
  }
};

export const cancelHabitReminder = async (
  notificationId?: string | null,
): Promise<void> => {
  if (!notificationId || Platform.OS === "web") {
    return;
  }

  try {
    await Notifications.cancelScheduledNotificationAsync(notificationId);
    console.log("Notification cancelled:", notificationId);
  } catch (error) {
    console.log("Notification cancellation failed:", error);
  }
};
