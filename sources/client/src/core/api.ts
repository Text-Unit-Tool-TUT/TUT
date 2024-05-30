import createClient from 'openapi-fetch';
import { parse } from 'papaparse';

import type { paths } from '../generated/openapi';
import { Filter, TextUnitPosition } from '../types';
import config from './config';

const api = createClient<paths>({ baseUrl: `${config.server.host}` });

export async function loadDatasets() {
  const res = await api.GET('/api/datasets');

  if (res.data && !res.error) return res.data;
  else throw new Error(res.error);
}

export async function loadDataset({ datasetSlug }: { datasetSlug: string }) {
  const res = await api.GET('/api/datasets/{datasetSlug}', {
    params: { path: { datasetSlug } },
  });

  if (res.data && !res.error) return res.data;
  else throw new Error(res.error);
}

export async function searchTextUnits({
  datasetSlug,
  query = '',
  from = 0,
  filters = {},
}: {
  datasetSlug: string;
  from?: number;
  query?: string;
  filters?: Record<string, Filter>;
}) {
  const res = await api.POST('/api/textUnits/search/{datasetSlug}', {
    params: { path: { datasetSlug } },
    body: { filters, query, from },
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

export async function loadPositions({
  datasetId,
}: {
  datasetId: string;
}): Promise<Record<string, TextUnitPosition>> {
  return new Promise((resolve, reject) => {
    const result: Record<string, TextUnitPosition> = {};
    parse<{ x: string; y: string; id: string; cluster: string }>(
      `/api/textUnits/positions/${datasetId}`,
      {
        download: true,
        header: true,
        step: (row) => {
          if (row.data.id)
            result[row.data.id] = { x: +row.data.x, y: +row.data.y, cluster: row.data.cluster };
        },
        complete: () => {
          resolve(result);
        },
        error(error: Error) {
          reject(error);
        },
      },
    );
  });
}
