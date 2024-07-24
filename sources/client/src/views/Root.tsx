import { FC, useMemo } from 'react';
import { RouterProvider } from 'react-router-dom';

import { AuthProvider } from '../core/auth/context';
import { ModalProvider } from '../core/modals';
import { NotificationProvider } from '../core/notifications/context';
import { getRouter } from '../core/router';

const Root: FC = () => {
  const router = useMemo(() => getRouter(), []);

  return (
    <NotificationProvider>
      <AuthProvider>
        <ModalProvider>
          <RouterProvider router={router} />
        </ModalProvider>
      </AuthProvider>
    </NotificationProvider>
  );
};

export default Root;
