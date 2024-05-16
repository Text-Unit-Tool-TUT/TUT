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
  dataset,
  query,
  from,
}: {
  dataset: string;
  query: string;
  from: number;
}) {
  const res = await api.GET('/api/textUnits/search/{datasetId}', {
    params: { path: { datasetId: dataset }, query: { query, from } },
  });
  if (res.data && !res.error) return res.data;
  else throw new Error(res.error);
}

export async function getSimilarTextUnits({
  datasetId,
  textUnitId,
  limit,
}: {
  datasetId: string;
  textUnitId: string;
  limit?: number;
}) {
  const res = await api.GET('/api/textUnits/similar/{datasetId}', {
    params: { path: { datasetId }, query: { textUnitId, limit } },
  });
  if (res.data && !res.error) return res.data;
  else throw new Error(res.error);
}

export async function loadDocument({
  dataset,
  documentId,
}: {
  dataset: string;
  documentId: string;
}) {
  const res = await api.GET('/api/documents/{dataset}/{documentId}', {
    params: { path: { dataset, documentId } },
  });

  if (res.data && !res.error) return res.data;
  else throw new Error(res.error);
}
