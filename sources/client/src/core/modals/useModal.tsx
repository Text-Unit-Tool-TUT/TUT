import { useContext } from 'react';

import { ModalContext } from './context';

export function useModal() {
  const { openModal, closeModal, isOpen } = useContext(ModalContext);
  return {
    isOpen,
    openModal,
    closeModal,
  };
}
