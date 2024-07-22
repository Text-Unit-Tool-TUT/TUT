import { noop } from 'lodash';
import { FC, PropsWithChildren, createContext, useCallback, useEffect, useState } from 'react';

import { NotificationsContainer } from './NotificationsContainer';
import { Notification } from './types';

/**
 * Type of the context
 */
export interface NotificationsContextType {
  notifications: Array<Notification>;
  notify: (Notification: Notification) => void;
  remove: (Notification: Notification) => void;
}

/**
 * Default context (used when creating the context)
 */
const initialNotificationsContext: NotificationsContextType = {
  notifications: [],
  notify: noop,
  remove: noop,
};

/**
 * React context
 */
export const NotificationsContext = createContext(initialNotificationsContext);

/*
 * Provider of the context
 */
export const NotificationProvider: FC<PropsWithChildren<unknown>> = ({ children }) => {
  const [notifContext, setNotifContext] = useState<NotificationsContextType>(
    initialNotificationsContext,
  );

  const notify: NotificationsContextType['notify'] = useCallback((notif: Notification) => {
    setNotifContext((prev) => ({
      ...prev,
      notifications: [{ date: new Date(), ...notif }, ...prev.notifications],
    }));
  }, []);

  const remove: NotificationsContextType['notify'] = useCallback((notif: Notification) => {
    setNotifContext((prev) => ({
      ...prev,
      notifications: prev.notifications.filter(
        (notification) =>
          !(
            notification.date === notif.date &&
            notification.text === notif.text &&
            notification.title === notif.title &&
            notification.type === notif.type
          ),
      ),
    }));
  }, []);

  /**
   * When functions changes
   * => update the context with their new definition
   */
  useEffect(() => {
    setNotifContext((prev) => ({ ...prev, notify, remove }));
  }, [notify, remove]);

  return (
    <NotificationsContext.Provider value={notifContext}>
      {children}
      <NotificationsContainer />
    </NotificationsContext.Provider>
  );
};
