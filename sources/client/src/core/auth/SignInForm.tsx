import { FC, useCallback, useState } from 'react';
import { GoSignIn } from 'react-icons/go';

import { Spinner } from '../../components/Loader';
import { useModal } from '../modals';
import { useAuth } from './useAuth';

export const SignInForm: FC<unknown> = () => {
  const { doAuth } = useAuth();
  const { closeModal } = useModal();
  const [login, setLogin] = useState('');
  const [password, setPasssword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<null | string>(null);

  const exec = useCallback(
    async (login: string, password: string) => {
      try {
        setLoading(true);
        setError(null);
        await doAuth(login, password);
        closeModal();
      } catch (e) {
        setError((e as Error).message);
      } finally {
        setLoading(false);
      }
    },
    [doAuth, closeModal],
  );

  return (
    <form
      className="w-100 p-3"
      onSubmit={async (e) => {
        e.preventDefault();
        exec(login, password);
      }}
    >
      <h2>Authentication</h2>
      {error && <p className="text-danger">{error}</p>}
      <div className="mb-1">
        <label htmlFor="signin-username" className="form-label">
          <small>Username</small>
          <span className="text-danger">*</span>
        </label>
        <input
          className="form-control "
          id="signin-username"
          type="text"
          name="user"
          value={login}
          onChange={(e) => setLogin(e.target.value)}
        />
      </div>

      <div className="mb-1">
        <label htmlFor="signin-password" className="form-label">
          <small>Password</small>
          <span className="text-danger">*</span>
        </label>
        <div className="d-flex">
          <input
            className="form-control "
            id="signin-password"
            type="password"
            name="password"
            value={password}
            onChange={(e) => setPasssword(e.target.value)}
          />
        </div>
      </div>

      <div className="my-3 pt-2 d-flex justify-content-end">
        <button disabled={loading} type="submit" className="btn btn-pill btn-primary">
          {loading && <Spinner className="spinner-border-sm" />}
          Sign-in
          <GoSignIn className="ms-1" />
        </button>
      </div>
    </form>
  );
};
