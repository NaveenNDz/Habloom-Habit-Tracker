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

export const prepareNitofications = async (): Promise<void> => {
  if (Platform.OS === "web") {
    return;
  }

  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("habit-reminders", {
      name: "Habit reminders",
      importance: Notifications.AndroidImportance.DEFAULT,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: "#526B55",
    });
  }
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
    await prepareNitofications();

    const permission = await Notifications.getPermissionsAsync();

    let status = permission.status;

    if (status !== "granted") {
      const requested = await Notifications.requestPermissionsAsync();

      status = requested.status;
    }

    if (status !== "granted") {
      return null;
    }

    const [hour, minute] = reminderTime.split(":").map(Number);

    const notificationId = await Notifications.scheduleNotificationAsync({
      content: {
        title: "Habloom reminder",
        body: `Time for: ${habitTitle}`,
        sound: true,
        data: {
          habitId,
        },
      },

      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DAILY,
        hour,
        minute,
        channelId: "habit-reminders",
      },
    });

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
  } catch (error) {
    console.log("Notification cancellation failed:", error);
  }
};
