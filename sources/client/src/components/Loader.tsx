import cx from 'classnames';
import { CSSProperties, FC } from 'react';

export const Loader: FC<{ className?: string; style?: CSSProperties | undefined }> = ({
  className,
  style,
}) => (
  <div className={cx('spinner-border', className)} style={style} role="status">
    <span className="visually-hidden">Loading...</span>
  </div>
);

export const LoaderFill: FC<{
  className?: string;
  style?: CSSProperties | undefined;
  message?: string;
}> = ({ className, style, message }) => (
  <div className={cx('loader-fill inset-0', className)} style={style}>
    <Loader />
    {message && <span>{message}</span>}
  </div>
);
