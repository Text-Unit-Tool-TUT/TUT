import { makeLoader } from 'react-router-typesafe';

import { loadContent } from '../../core/api';

export const aboutPageLoader = makeLoader(async () => ({
  content: await loadContent('about'),
}));
