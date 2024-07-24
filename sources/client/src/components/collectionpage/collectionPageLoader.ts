import { makeLoader } from 'react-router-typesafe';

import { loadCollection } from '../../core/api';

export const collectionPageLoader = makeLoader(
  async ({ params: { datasetSlug, collectionId } }) => {
    if (!datasetSlug) throw new Error('Required dataset slug is missing');
    if (!collectionId) throw new Error('Required collection ID is missing');

    return { collection: await loadCollection({ datasetSlug, collectionId, size: 0 }) };
  },
);
