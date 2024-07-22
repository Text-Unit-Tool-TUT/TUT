import { isArray } from 'lodash';
import { FC, PropsWithChildren, ReactNode, useEffect } from 'react';

import { useKeyboardShortcuts } from '../../hooks/useKeyboardShortcuts';
import { useModal } from './useModal';

export interface ModalProps {
  title?: ReactNode | string;
  withCloseButton?: boolean;
}

export const Modal: FC<PropsWithChildren<ModalProps>> = ({
  children,
  title,
  withCloseButton = true,
}) => {
  const { closeModal } = useModal();
  const { register } = useKeyboardShortcuts();
  const childrenArray = isArray(children) ? children : [children];
  const body = childrenArray[0];
  const footer = childrenArray[1];

  useEffect(() => {
    register({ code: 'Escape', handler: closeModal });
  }, [closeModal, register]);

  return (
    <>
      <div className="modal-header">
        {title && <h5 className="modal-title">{title}</h5>}
        {withCloseButton && (
          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="modal"
            aria-label="Close"
            onClick={() => closeModal()}
          ></button>
        )}
      </div>
      <div className="modal-body">{body}</div>
      {footer && <div className="modal-footer">{footer}</div>}
    </>
  );
};
