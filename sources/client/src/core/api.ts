import { DocumentRendererProps } from '@keystone-6/document-renderer';
import createClient from 'openapi-fetch';
import { parse } from 'papaparse';

import { config } from '../config';
import type { paths } from '../generated/openapi';
import { Filter, TextUnitPosition } from '../types';
import { ApiError } from '../utils/error';

const api = createClient<paths>({ baseUrl: `${config.server.host}` });

export async function loadDatasets() {
  const res = await api.GET('/api/datasets');
  if (res.data && !res.error) return res.data;
  else throw new ApiError(res.error);
}

export async function loadDataset({ datasetSlug }: { datasetSlug: string }) {
  const res = await api.GET('/api/datasets/{datasetSlug}', {
    params: { path: { datasetSlug } },
  });
  if (res.data && !res.error) return res.data;
  else {
    throw new ApiError(res.error);
  }
}

export async function searchTextUnits({
  datasetSlug,
  query = '',
  from = 0,
  size = 30,
  filters = {},
  onlyIDs = false,
  scrollTimeout,
}: {
  datasetSlug: string;
  from?: number;
  size?: number;
  query?: string;
  filters?: Record<string, Filter>;
  onlyIDs?: boolean;
  scrollTimeout?: string;
}) {
  const res = await api.POST('/api/datasets/{datasetSlug}/textUnits_search', {
    params: { path: { datasetSlug } },
    body: { filters, query, from, size, onlyIDs, scrollTimeout },
  });
  if (res.data && !res.error) return res.data;
  else throw new ApiError(res.error);
}

async function searchScroll(datasetSlug: string, scrollId: string, onlyIDs: boolean) {
  const res = await api.POST('/api/datasets/{datasetSlug}/textUnits_scroll', {
    params: { path: { datasetSlug } },
    body: { scrollId, onlyIDs, scrollTimeout: '10s' },
  });
  if (res.data && !res.error) return res.data;
  else throw new ApiError(res.error);
}

export async function getAllTextUnitsIDs({
  datasetSlug,
  query = '',
  filters = {},
}: {
  datasetSlug: string;
  query?: string;
  filters?: Record<string, Filter>;
}) {
  let ids: string[] = [];
  let total = -1;
  let scrollId: string | undefined;
  while (total < 0 || total > ids.length) {
    const response = await ((
      scrollId
        ? searchScroll(datasetSlug, scrollId, true)
        : searchTextUnits({
            datasetSlug,
            query,
            filters,
            from: 0,
            size: 1000,
            onlyIDs: true,
            scrollTimeout: '10s',
          })
    ) as ReturnType<typeof searchScroll>);
    ids = ids.concat(response.results as string[]);
    total = response.total;
    scrollId = response.scrollId;
  }
  return { ids, total };
}

export async function autocomplete({
  field,
  datasetSlug,
  query = '',
  size = 10,
  includes,
  filters = {},
}: {
  field: string;
  datasetSlug: string;
  size?: number;
  query?: string;
  includes?: string;
  filters?: Record<string, Filter>;
}) {
  const res = await api.POST('/api/datasets/{datasetSlug}/textUnits_autocomplete', {
    params: { path: { datasetSlug } },
    body: { field, filters, query, size, includes },
  });
  if (res.data && !res.error) return res.data;
  else throw new ApiError(res.error);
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
  const res = await api.GET('/api/datasets/{datasetSlug}/textUnits_similar', {
    params: { path: { datasetSlug }, query: { textUnitId, limit } },
  });
  if (res.data && !res.error) return res.data;
  else throw new ApiError(res.error);
}

export async function loadDocument({
  datasetSlug,
  documentId,
}: {
  datasetSlug: string;
  documentId: string;
}) {
  const res = await api.GET('/api/datasets/{datasetSlug}/documents/{documentId}', {
    params: { path: { datasetSlug, documentId } },
  });

  if (res.data && !res.error) return res.data;
  else throw new ApiError(res.error);
}

export async function loadTextUnit({
  datasetSlug,
  textUnitId,
}: {
  datasetSlug: string;
  textUnitId: string;
}) {
  const res = await api.GET('/api/datasets/{datasetSlug}/textUnits/{textUnitId}', {
    params: { path: { datasetSlug, textUnitId } },
  });

  if (res.data && !res.error) return res.data;
  else throw new ApiError(res.error);
}

export async function loadPositions({
  datasetSlug,
}: {
  datasetSlug: string;
}): Promise<Record<string, TextUnitPosition>> {
  return new Promise((resolve, reject) => {
    const result: Record<string, TextUnitPosition> = {};
    parse<{ x: string; y: string; id: string; cluster: string }>(
      `/api/datasets/${datasetSlug}/textUnits_positions`,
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

export async function loadContent(name: string): Promise<DocumentRendererProps['document']> {
  try {
    const resp = await fetch(`/data/content/${name}.json`);
    const json = await resp.json();
    return json as DocumentRendererProps['document'];
  } catch (e) {
    console.error(e);
    return [];
  }
}

export async function loadSource({
  datasetSlug,
  sourceId,
  from,
  size,
}: {
  datasetSlug: string;
  sourceId: string;
  from?: number;
  size?: number;
}) {
  const res = await api.GET('/api/datasets/{datasetSlug}/sources/{sourceId}', {
    params: { path: { datasetSlug, sourceId }, query: { from, size } },
  });

  if (res.data && !res.error) return res.data;
  else throw new ApiError(res.error);
}

export async function loadCollection({
  datasetSlug,
  collectionId,
  from,
  size,
}: {
  datasetSlug: string;
  collectionId: string;
  from?: number;
  size?: number;
}) {
  const res = await api.GET('/api/datasets/{datasetSlug}/collections/{collectionId}', {
    params: { path: { datasetSlug, collectionId }, query: { from, size } },
  });

  if (res.data && !res.error) return res.data;
  else throw new ApiError(res.error);
}

export async function textUnitTagsSearch(datasetSlug: string, search?: string) {
  const res = await api.GET('/api/datasets/{datasetSlug}/textUnits_search_tags', {
    params: { path: { datasetSlug }, query: { search } },
  });

  if (res.data && !res.error) return res.data;
  else throw new ApiError(res.error);
}

export async function textUnitTagsUpdate(datasetSlug: string, textUnitId: string, tags: string[]) {
  const res = await api.POST('/api/datasets/{datasetSlug}/textUnits/{textUnitId}/tags', {
    params: { path: { datasetSlug, textUnitId } },
    body: { tags },
  });
  if (res.data && !res.error) return;
  else throw new ApiError(res.error);
}

export async function authSignIn(login: string, password: string) {
  const res = await api.POST('/api/auth/login', {
    body: { login, password },
  });
  return res.data || null;
}

export async function authSignOut() {
  await api.POST('/api/auth/logout', {});
}

export async function authWhoami() {
  const res = await api.GET('/api/auth/whoami', {});
  return res.data || null;
}
