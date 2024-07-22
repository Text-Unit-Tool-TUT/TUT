import cx from 'classnames';
import { FC, useContext, useRef } from 'react';

import { useClickOutside } from '../../hooks/useClickOutside';
import { ModalContext } from './context';

export const ModalContainer: FC = () => {
  const modalRef = useRef<HTMLDivElement | null>(null);
  const { isOpen, content, closeModal, size, className } = useContext(ModalContext);

  // Register click outside event to close the modal.
  useClickOutside(modalRef, closeModal);

  return content ? (
    <div
      className={cx('modal fade', isOpen && 'show')}
      style={{ display: 'block' }}
      tabIndex={-1}
      role="dialog"
      aria-hidden="true"
    >
      <div
        ref={modalRef}
        className={cx('modal-dialog modal-dialog-centered', className, size && `modal-${size}`)}
        role="document"
      >
        <div id="modal-content" className="modal-content">
          {content}
        </div>
      </div>
    </div>
  ) : null;
};
