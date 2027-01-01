export type NotificationVariant = "error";

export type AppNotification = {
  id: number;
  message: string;
  variant: NotificationVariant;
};

type NotificationListener = (notification: AppNotification) => void;

const DEFAULT_ERROR_MESSAGE = "Something went wrong. Please try again.";
const MAX_PENDING_NOTIFICATIONS = 5;

let nextId = 0;
const listeners = new Set<NotificationListener>();
const pendingNotifications: AppNotification[] = [];

export function notifyError(message?: string | null) {
  const notification: AppNotification = {
    id: ++nextId,
    message: message?.trim() || DEFAULT_ERROR_MESSAGE,
    variant: "error",
  };

  if (listeners.size === 0) {
    pendingNotifications.push(notification);
    if (pendingNotifications.length > MAX_PENDING_NOTIFICATIONS) {
      pendingNotifications.shift();
    }
    return;
  }

  listeners.forEach((listener) => listener(notification));
}

export function subscribeNotifications(listener: NotificationListener) {
  listeners.add(listener);

  if (pendingNotifications.length > 0) {
    const queuedNotifications = pendingNotifications.splice(0);
    queuedNotifications.forEach((notification) => listener(notification));
  }

  return () => {
    listeners.delete(listener);
  };
}
