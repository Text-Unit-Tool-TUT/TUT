import createClient from 'openapi-fetch';

import type { paths } from '../generated/openapi';
import config from './config';

const api = createClient<paths>({ baseUrl: `${config.server.host}` });

export async function loadDatasets() {
  const res = await api.GET('/api/datasets');

  if (res.data && !res.error) return res.data;
  else throw new Error(res.error);
}

export async function searchTextUnits({
  datasetSlug,
  query,
  from,
}: {
  datasetSlug: string;
  query: string;
  from: number;
}) {
  const res = await api.GET('/api/textUnits/search/{datasetSlug}', {
    params: { path: { datasetSlug }, query: { query, from } },
  });
  if (res.data && !res.error) return res.data;
  else throw new Error(res.error);
}

export async function getSimilarTextUnits({
  datasetSlug,
  textUnitId,
  limit,
}: {
  datasetSlug: string;
  textUnitId: string;
  limit?: number;
}) {
  const res = await api.GET('/api/textUnits/similar/{datasetSlug}', {
    params: { path: { datasetSlug }, query: { textUnitId, limit } },
  });
  if (res.data && !res.error) return res.data;
  else throw new Error(res.error);
}

export async function loadDocument({
  datasetSlug,
  documentId,
}: {
  datasetSlug: string;
  documentId: string;
}) {
  const res = await api.GET('/api/documents/{datasetSlug}/{documentId}', {
    params: { path: { datasetSlug, documentId } },
  });

  if (res.data && !res.error) return res.data;
  else throw new Error(res.error);
}
