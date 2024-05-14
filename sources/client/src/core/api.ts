import OpenAPIClientAxios from 'openapi-client-axios';

import { Client as APIClient } from '../generated/openapi';
import config from './config';

const api = new OpenAPIClientAxios({
  definition: `${config.server.host}/swagger.json/`,
  withServer: '/api',
});
api.init<APIClient>();

export async function loadDatasets() {
  const client = await api.getClient<APIClient>();
  const res = await client.ListDatasets();

  return res.data;
}

export async function searchTextsUnits({
  dataset,
  query,
  from,
}: {
  dataset: string;
  query: string;
  from: number;
}) {
  const client = await api.getClient<APIClient>();
  const res = await client.SearchTextUnits({ query, datasetId: dataset, from });

  return res.data;
}

export async function loadDocument({
  dataset,
  documentId,
}: {
  dataset: string;
  documentId: string;
}) {
  const client = await api.getClient<APIClient>();
  const res = await client.GetDocument({ dataset, documentId });

  return res.data;
}
