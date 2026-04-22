import { Capacitor } from "@capacitor/core";
import { PushNotifications } from "@capacitor/push-notifications";

export interface PushNotificationToken {
  value: string;
}

export async function initPushNotifications(
  onToken?: (token: PushNotificationToken) => void,
  onNotification?: (notification: { title?: string; body?: string; data: Record<string, unknown> }) => void,
) {
  if (!Capacitor.isNativePlatform()) {
    console.log("[Push] Not a native platform — skipping push setup");
    return;
  }

  // Request permission
  const permResult = await PushNotifications.requestPermissions();
  if (permResult.receive !== "granted") {
    console.warn("[Push] Permission not granted");
    return;
  }

  // Register with APNS / FCM
  await PushNotifications.register();

  // Listen for registration success
  PushNotifications.addListener("registration", (token) => {
    console.log("[Push] Registered with token:", token.value);
    onToken?.(token);
  });

  // Listen for registration errors
  PushNotifications.addListener("registrationError", (err) => {
    console.error("[Push] Registration error:", err);
  });

  // Listen for notifications received while app is in foreground
  PushNotifications.addListener("pushNotificationReceived", (notification) => {
    console.log("[Push] Received in foreground:", notification);
    onNotification?.({
      title: notification.title ?? undefined,
      body: notification.body ?? undefined,
      data: (notification.data as Record<string, unknown>) || {},
    });
  });

  // Listen for notification taps (when user taps a notification)
  PushNotifications.addListener("pushNotificationActionPerformed", (action) => {
    console.log("[Push] Action performed:", action);
    const n = action.notification;
    onNotification?.({
      title: n.title ?? undefined,
      body: n.body ?? undefined,
      data: (n.data as Record<string, unknown>) || {},
    });
  });
}

export async function getDeliveredNotifications() {
  if (!Capacitor.isNativePlatform()) return [];
  const result = await PushNotifications.getDeliveredNotifications();
  return result.notifications;
}

export async function clearAllNotifications() {
  if (!Capacitor.isNativePlatform()) return;
  await PushNotifications.removeAllDeliveredNotifications();
}
