import { FC, useEffect } from 'react';

export const Loader: FC<{ message: string; onUnMount?: () => void }> = ({ message, onUnMount }) => {
  useEffect(() => {
    return () => {
      if (onUnMount) onUnMount();
    };
  }, [onUnMount]);

  return (
    <div
      style={{
        width: '100vw',
        height: '100vh',
        opacity: 0.85,
        backgroundColor: '#FFF',
        position: 'fixed',
        top: 0,
        left: 0,
        zIndex: '9999',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#000',
      }}
    >
      <p>{message}</p>
    </div>
  );
};
