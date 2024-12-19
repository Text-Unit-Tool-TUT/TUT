import { Tooltip } from '@ouestware/tooltip';
import { FC } from 'react';
import { FaUserCircle } from 'react-icons/fa';
import { GoSignIn, GoSignOut } from 'react-icons/go';

import { useModal } from '../modals';
import { SignInForm } from './SignInForm';
import { useAuth } from './useAuth';

export const SignInOrUser: FC<unknown> = () => {
  const { openModal } = useModal();
  const { user, signout } = useAuth();

  return (
    <>
      {user ? (
        <Tooltip
          className="end-0"
          attachment={['bottom', 'right']}
          targetAttachment={['top', 'right']}
        >
          <button className="btn btn-primary" title={`You are connected as ${user.name}`}>
            <FaUserCircle size={'2em'} className="" />
          </button>
          <ul className="list-unstyled">
            <li>
              <button
                type="button"
                className="btn btn-link text-white"
                onClick={signout}
                title={`You are connected as ${user.name}`}
              >
                <GoSignOut className="me-1" />
                Sign-out
              </button>
            </li>
          </ul>
        </Tooltip>
      ) : (
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => openModal(<SignInForm />)}
          title={`Sign-in`}
        >
          Sign-in
          <GoSignIn className="ms-1" />
        </button>
      )}
    </>
  );
};
