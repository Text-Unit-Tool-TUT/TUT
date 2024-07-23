import { useContext } from 'react';

import { AuthContext } from './context';

export function useAuth() {
  const { user, signin, signout, doAuth } = useContext(AuthContext);
  return {
    user,
    doAuth,
    signin,
    signout,
  };
}
