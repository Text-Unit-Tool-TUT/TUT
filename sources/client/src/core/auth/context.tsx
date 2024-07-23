import { noop } from 'lodash';
import { FC, PropsWithChildren, createContext, useCallback, useEffect, useState } from 'react';

import { authSignIn } from '../api';
import { useModal } from '../modals';
import { SignInForm } from './SignInForm';

/**
 * Type of the context
 */
export interface AuthContextType {
  user: null | { name: string; token: string };
  doAuth: (login: string, password: string) => Promise<void>;
  signin: () => void;
  signout: () => void;
}

// eslint-disable-next-line
async function asyncNoop(..._args: any[]) {
  return;
}
/**
 * Default context (used when creating the context)
 */
const initialContext: AuthContextType = {
  user: null,
  doAuth: asyncNoop,
  signin: noop,
  signout: noop,
};

/**
 * React context
 */
export const AuthContext = createContext(initialContext);

/*
 * Provider of the context
 */
export const AuthProvider: FC<PropsWithChildren<unknown>> = ({ children }) => {
  const { openModal } = useModal();
  const [authContext, setAuthContext] = useState<AuthContextType>(initialContext);

  const signout: AuthContextType['signout'] = useCallback(() => {
    localStorage.removeItem('user');
    setAuthContext((prev) => ({
      ...prev,
      user: null,
    }));
  }, []);

  const doAuth: AuthContextType['doAuth'] = useCallback(async (login: string, password: string) => {
    const resp = await authSignIn(login, password);
    if (resp !== null) {
      setAuthContext((prev) => ({
        ...prev,
        user: resp,
      }));
      localStorage.setItem('user', JSON.stringify(resp));
    }
  }, []);

  const signin: AuthContextType['signin'] = useCallback(() => {
    openModal(<SignInForm />);
  }, [openModal]);

  /**
   * When functions changes
   * => update the context with their new definition
   */
  useEffect(() => {
    const userSaved = localStorage.getItem('user');
    const user = userSaved ? JSON.parse(userSaved) : null;
    setAuthContext({ signin, signout, doAuth, user });
  }, [signin, signout, doAuth]);

  return <AuthContext.Provider value={authContext}>{children}</AuthContext.Provider>;
};
