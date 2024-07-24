import { makeLoader } from 'react-router-typesafe';

import { loadDataset } from '../../core/api';

export const datasetLoader = makeLoader(async ({ params: { datasetSlug } }) => {
  if (!datasetSlug) throw new Error('Required dataset slug is missing');

  return { dataset: await loadDataset({ datasetSlug }) };
});
