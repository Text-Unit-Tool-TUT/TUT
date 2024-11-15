import { makeLoader } from 'react-router-typesafe';

import { loadContent, loadDatasets } from '../../core/api';

export const homePageLoader = makeLoader(async () => {
  return {
    datasets: await loadDatasets(),
    content: await loadContent('welcome'),
  };
});
