import { FC, useMemo } from 'react';
import { RouterProvider } from 'react-router-dom';

import { NotificationProvider } from '../core/notifications/context';
import { getRouter } from '../core/router';

const Root: FC = () => {
  const router = useMemo(() => getRouter(), []);

  return (
    <NotificationProvider>
      <RouterProvider router={router} />
    </NotificationProvider>
  );
};

export default Root;
