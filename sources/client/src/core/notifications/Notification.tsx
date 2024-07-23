import { FC, ReactNode, useState } from 'react';
import {
  MdCheckCircleOutline,
  MdErrorOutline,
  MdInfoOutline,
  MdWarningAmber,
} from 'react-icons/md';

import { dateToFromAgo } from '../../utils/date';
import { Notification as NotificationType } from './types';

// Matching icon per type
const typeToIcon: Record<NotificationType['type'], ReactNode> = {
  info: <MdInfoOutline className="text-info me-1" size="1.5em" />,
  warning: <MdWarningAmber className="text-warning me-1" size="1.5em" />,
  success: <MdCheckCircleOutline className="text-success me-1" size="1.5em" />,
  error: <MdErrorOutline className="text-danger me-1" size="1.5em" />,
};

export const Notification: FC<NotificationType> = ({ title, date, type, text }) => {
  const [open, setOpen] = useState<boolean>(true);

  return (
    <div className={`toast fade ${open ? 'show' : 'hide'} ${type}`}>
      <div className="toast-header">
        {typeToIcon[type]}
        &nbsp;
        <strong className="me-auto ml-1">{title || type}</strong>
        {date && <small>{dateToFromAgo(date)}</small>}
        <button type="button" className="ms-2 btn-close" onClick={() => setOpen(false)}></button>
      </div>
      <div className="toast-body">{text}</div>
    </div>
  );
};
