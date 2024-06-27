import cx from 'classnames';
import { FC } from 'react';

import { BadgeType } from '../../types';

const Badge: FC<BadgeType> = ({ className, label, value, link }) => {
  const content = (
    <>
      {label && <span className="opacity-50">{label}: </span>}
      {value}
    </>
  );
  const classes = cx('badge rounded-pill me-2', className || 'text-primary border border-primary');

  return link ? (
    <a className={classes} href={link}>
      {content}
    </a>
  ) : (
    <span className={classes}>{content}</span>
  );
};

export default Badge;
