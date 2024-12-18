import cx from 'classnames';
import { FC, useEffect, useState } from 'react';
import { FaRegArrowAltCircleUp } from 'react-icons/fa';

export const ScrollToTop: FC = () => {
  const [isNotOnTop, setIsNotOnTop] = useState(false);

  useEffect(() => {
    setIsNotOnTop(false);
    const handleScroll = () => {
      setIsNotOnTop(window.scrollY > window.innerHeight);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <button
      style={{ background: 'rgba(255,255,255,0.5)' }}
      className={cx(
        'btn btn-link position-fixed bottom-0 end-0 p-3 d-flex align-items-center flex-column',
        isNotOnTop ? 'show' : 'visually-hidden',
      )}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      <FaRegArrowAltCircleUp />
      Back to top
    </button>
  );
};
