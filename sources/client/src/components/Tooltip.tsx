import cx from 'classnames';
import { type FC, type HTMLAttributes, useCallback, useRef, useState } from 'react';

interface TooltipProps extends HTMLAttributes<unknown> {
  children: [JSX.Element, JSX.Element];
  tag?: keyof JSX.IntrinsicElements;
  rootTag?: keyof JSX.IntrinsicElements;
  mode?: 'bottom' | 'right' | 'left' | 'top' | 'auto';
  disableTooltip?: boolean;
  tooltipClassName?: string;
}

export const Tooltip: FC<TooltipProps> = (props) => {
  const {
    children,
    tag,
    rootTag,
    mode = 'auto',
    disableTooltip,
    tooltipClassName,
    ...attributes
  } = props;
  const [target, tooltip] = children;
  const [showTip, setShowTip] = useState<boolean>(false);
  const Tag = tag || 'div';
  const RootTag = rootTag || 'div';
  const hideTimeoutId = useRef<number | null>(null);

  const hide = useCallback(() => {
    hideTimeoutId.current = window.setTimeout(() => setShowTip(false), 300);
  }, [hideTimeoutId]);

  const show = useCallback(() => {
    if (hideTimeoutId.current) {
      window.clearTimeout(hideTimeoutId.current);
      hideTimeoutId.current = null;
    }
    setShowTip(true);
  }, [hideTimeoutId]);

  return (
    <RootTag
      {...(attributes || {})}
      className={cx(attributes?.className, 'tooltip-container')}
      style={{
        ...(attributes.style || {}),
        position: 'relative',
      }}
    >
      <Tag onMouseEnter={show} onMouseLeave={hide}>
        {target}
      </Tag>
      {!disableTooltip && showTip && (
        <div
          onMouseEnter={show}
          onMouseLeave={hide}
          role="tooltip"
          className={cx('tooltip', 'show', `bs-tooltip-${mode}`, tooltipClassName)}
        >
          <div className="tooltip-arrow" />
          <div className="tooltip-inner">{tooltip}</div>
        </div>
      )}
    </RootTag>
  );
};
