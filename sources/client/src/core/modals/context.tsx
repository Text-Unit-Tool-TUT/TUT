import cx from 'classnames';
import { noop } from 'lodash';
import {
  FC,
  PropsWithChildren,
  ReactNode,
  createContext,
  useCallback,
  useEffect,
  useState,
} from 'react';
import { useLocation } from 'react-router-dom';

import { ModalContainer } from './ModalContainer';

/**
 * Type of the modal context
 */
export interface ModalContextType {
  isOpen: boolean;
  size?: string;
  className?: string;
  content: ReactNode | JSX.Element | null;
  openModal: (
    content: ReactNode | JSX.Element | null,
    size?: string,
    optionalClasses?: string,
  ) => void;
  closeModal: () => void;
}

/**
 * Default modal context (used when creating the context)
 */
const initialModalContext: ModalContextType = {
  isOpen: false,
  content: null,
  openModal: noop,
  closeModal: noop,
};

/**
 * Modal react context
 */
export const ModalContext = createContext(initialModalContext);

/*
 * Provider of the modal context
 */
export const ModalProvider: FC<PropsWithChildren<unknown>> = ({ children }) => {
  const location = useLocation();
  const [modalContext, setModalContext] = useState<ModalContextType>(initialModalContext);

  const openModal: ModalContextType['openModal'] = useCallback((content, size, className) => {
    document.body.classList.add('modal-open');
    setModalContext((prev) => ({
      ...prev,
      isOpen: false,
      size,
      className,
      content,
    }));
    setTimeout(
      () =>
        setModalContext((prev) => ({
          ...prev,
          isOpen: true,
        })),
      0,
    );
  }, []);

  const closeModal = useCallback(() => {
    setModalContext((prev) => ({
      ...prev,
      isOpen: false,
    }));
    setTimeout(() => {
      document.body.classList.remove('modal-open');
      setModalContext((prev) => ({
        ...prev,
        isOpen: false,
        size: undefined,
        className: undefined,
        content: null,
      }));
    }, 0);
  }, []);

  /**
   * When functions changes
   * => update the modal context with their new definition
   */
  useEffect(() => {
    setModalContext((prev) => ({ ...prev, closeModal, openModal }));
  }, [closeModal, openModal]);

  /**
   * When route change
   * => close modal on route change
   */
  useEffect(() => {
    closeModal();
  }, [closeModal, location]);

  return (
    <ModalContext.Provider value={modalContext}>
      {children}
      {modalContext.content && (
        <div className={cx('modal-backdrop fade', modalContext.isOpen && 'show')} />
      )}
      <ModalContainer />
    </ModalContext.Provider>
  );
};
