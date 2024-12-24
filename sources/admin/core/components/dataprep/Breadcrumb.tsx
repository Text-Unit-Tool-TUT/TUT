import { orderBy } from 'lodash';
import { FC } from 'react';

import './Breadcrumb.css';

export type Step = 'upload' | 'types' | 'mapping' | 'generate';
const steps: Record<Step, { order: number; label: string }> = {
  upload: { order: 0, label: 'Upload' },
  types: { order: 1, label: 'Types' },
  mapping: { order: 2, label: 'Mapping' },
  generate: { order: 3, label: 'Generate' },
};

interface BreadcrumbProps {
  selected: Step;
  onChange: (step: Step) => void;
}
export const Breadcrumb: FC<BreadcrumbProps> = ({ selected, onChange }) => {
  const selectedOrder = steps[selected].order;
  return (
    <div className="btn-group btn-breadcrumb" style={{ width: '100%' }}>
      {orderBy(
        Object.entries(steps).map(([step, value]) => ({ ...value, id: step })),
        'order',
      ).map((step) => (
        <button
          className={step.order > selectedOrder ? 'btn btn-light' : 'btn btn btn-dark'}
          key={step.id}
          disabled={step.order > selectedOrder}
          onClick={() => onChange(step.id as Step)}
        >
          {step.label}
        </button>
      ))}
    </div>
  );
};
