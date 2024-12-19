import { FC, ReactNode, useState } from 'react';
import AnimateHeight from 'react-animate-height';
import { BsChevronDown, BsChevronUp } from 'react-icons/bs';

export const ExpandBlock: FC<{ children: [ReactNode, ReactNode]; initiallyExpanded?: boolean }> = ({
  initiallyExpanded,
  children: [header, children],
}) => {
  const [expanded, setExpanded] = useState(initiallyExpanded || false);

  return (
    <>
      <div>
        <button
          className="btn btn-link fs-6 mb-0 w-100 text-start border-0 ps-0 text-dark text-decoration-none d-flex flex-row align-items-baseline"
          onClick={() => setExpanded((v) => !v)}
        >
          {expanded ? <BsChevronUp className="me-3" /> : <BsChevronDown className="me-3" />}
          {header}
        </button>
      </div>

      <AnimateHeight height={expanded ? 'auto' : 0} duration={400}>
        {children}
      </AnimateHeight>
    </>
  );
};
