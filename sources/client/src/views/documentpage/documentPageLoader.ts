import { makeLoader } from 'react-router-typesafe';

import { loadDocument } from '../../core/api';

export const documentPageLoader = makeLoader(async ({ params: { datasetSlug, documentId } }) => {
  if (!datasetSlug) throw new Error('Required dataset slug is missing');
  if (!documentId) throw new Error('Required document ID is missing');

  return { document: await loadDocument({ datasetSlug, documentId }) };
});
