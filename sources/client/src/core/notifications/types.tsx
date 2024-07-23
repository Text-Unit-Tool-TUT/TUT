import { ReactNode } from 'react';

export interface Notification {
  title?: ReactNode;
  text: ReactNode;
  date?: Date;
  type: 'success' | 'error' | 'warning' | 'info';
}
