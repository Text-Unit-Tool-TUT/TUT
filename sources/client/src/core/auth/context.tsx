import { LoaderFill } from '@ouestware/loaders';
import { noop } from 'lodash';
import { FC, PropsWithChildren, createContext, useCallback, useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';

import { User } from '../../types';
import { authSignIn, authWhoami } from '../api';
import { useModal } from '../modals';
import { SignInForm } from './SignInForm';

/**
 * Type of the context
 */
export interface AuthContextType {
  user: null | User;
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
  const [loading, setLoading] = useState(true);
  const [authContext, setAuthContext] = useState<AuthContextType>(initialContext);
  const [, setCookie, removeCookie] = useCookies(['tut'], { doNotParse: true });

  const signout: AuthContextType['signout'] = useCallback(() => {
    setAuthContext((prev) => ({
      ...prev,
      user: null,
    }));
    removeCookie('tut');
    window.location.reload();
  }, [removeCookie]);

  const doAuth: AuthContextType['doAuth'] = useCallback(
    async (login: string, password: string) => {
      const resp = await authSignIn(login, password);
      if (resp !== null) {
        setAuthContext((prev) => ({
          ...prev,
          user: resp.user,
        }));
        setCookie('tut', resp.token, { sameSite: true });
        window.location.reload();
      }
    },
    [setCookie],
  );

  const signin: AuthContextType['signin'] = useCallback(() => {
    openModal(<SignInForm />);
  }, [openModal]);

  /**
   * When functions changes
   * => update the context with their new definition
   */
  useEffect(() => {
    setLoading(true);
    authWhoami()
      .then((data) => {
        setAuthContext({ signin, signout, doAuth, user: data });
      })
      .finally(() => setLoading(false));
  }, [signin, signout, doAuth]);

  return (
    <AuthContext.Provider value={authContext}>
      {loading ? <LoaderFill /> : children}
    </AuthContext.Provider>
  );
};
