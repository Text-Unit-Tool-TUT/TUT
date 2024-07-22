import { useContext } from "react";

import { NotificationsContext } from "./context";

export function useNotifications() {
  const { notifications, notify, remove } = useContext(NotificationsContext);
  return {
    notifications,
    notify,
    remove,
  };
}
