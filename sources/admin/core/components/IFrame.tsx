import axios from 'axios';
import { omit } from 'lodash';
import { FC, IframeHTMLAttributes, useEffect, useState } from 'react';

export const IFrame: FC<IframeHTMLAttributes<HTMLIFrameElement> & { hideOnError?: boolean }> = (
  props,
) => {
  const [hide, setHide] = useState(props.hideOnError || false);

  useEffect(() => {
    if (props.hideOnError && props.src) {
      console.log('check iframe');
      // check it
      axios
        .get(props.src)
        .then(() => setHide(false))
        .catch(() => setHide(true));
    }
  }, [props.src, props.hideOnError]);

  if (hide) return null;
  return <iframe {...omit(props, ['hideOnError'])} />;
};
