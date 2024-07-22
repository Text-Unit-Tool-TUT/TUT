import { FC, useCallback, useEffect, useRef } from 'react';

import { config } from '../../config';
import { Notification } from './Notification';
import { Notification as NotificationType } from './types';
import { useNotifications } from './useNotifications';

const NotificationWrapper: FC<NotificationType> = (notif) => {
  const { remove } = useNotifications();
  const timeoutId = useRef<number | null>(null);

  const startTimer = useCallback(() => {
    timeoutId.current = window.setTimeout(() => remove(notif), config.notificationTimeoutMs);
    return () => {
      if (timeoutId.current) window.clearTimeout(timeoutId.current);
    };
  }, [notif, remove]);

  const clearTimer = useCallback(() => {
    if (timeoutId.current) window.clearTimeout(timeoutId.current);
  }, [timeoutId]);

  /**
   * When component mount, we start the timer
   * and clean-up it on unmount
   */
  useEffect(() => {
    startTimer();
    return () => {
      clearTimer();
    };
  }, [startTimer, clearTimer]);

  return (
    <div onMouseEnter={() => clearTimer()} onMouseLeave={() => startTimer()}>
      <Notification {...notif} />
    </div>
  );
};

export const NotificationsContainer: FC = () => {
  const { notifications } = useNotifications();

  return (
    <div className="notifications">
      {notifications.map((notification, index) => (
        <NotificationWrapper key={index} {...notification} />
      ))}
    </div>
  );
};
