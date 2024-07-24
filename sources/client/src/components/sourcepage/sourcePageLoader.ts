import { makeLoader } from 'react-router-typesafe';

import { loadSource } from '../../core/api';

export const sourcePageLoader = makeLoader(async ({ params: { datasetSlug, sourceId } }) => {
  if (!datasetSlug) throw new Error('Required dataset slug is missing');
  if (!sourceId) throw new Error('Required source ID is missing');

  return { source: await loadSource({ datasetSlug, sourceId, size: 0 }) };
});
