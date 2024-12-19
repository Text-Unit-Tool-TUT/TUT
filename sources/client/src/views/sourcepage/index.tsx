import { InfiniteScroll } from '@ouestware/infinite-scroll';
import { FC, useCallback } from 'react';
import { FaHome } from 'react-icons/fa';
import { useLoaderData } from 'react-router-typesafe';

import { Breadcrumb } from '../../components/Breadcrumb';
import { MediaGallery } from '../../components/MediaGallery';
import NavBar from '../../components/layout/NavBar';
import { TextUnit } from '../../components/textunit/TextUnit';
import { loadSource } from '../../core/api';
import { useDatasetContext } from '../../core/context';
import { getDatasetURL } from '../../core/router';
import { getDatasetLabel } from '../../utils/translate';
import { sourcePageLoader } from './sourcePageLoader';

const SourcePage: FC = () => {
  const { dataset } = useDatasetContext();
  const {
    source: {
      source: { id, label, medias },
      textUnits,
    },
  } = useLoaderData<typeof sourcePageLoader>();

  const fetchTextUnits = useCallback(
    async (from: number) => {
      const resp = await loadSource({ datasetSlug: dataset.slug, sourceId: id, from, size: 100 });
      return { data: resp.textUnits.values, total: resp.textUnits.counts.textunits };
    },
    [dataset.slug, id],
  );

  return (
    <>
      <NavBar fluid currentPage="datasets" />

      <header className="container-fluid my-4">
        <Breadcrumb
          items={[
            { url: '/', content: <FaHome />, title: 'TUT Welcome' },
            { url: getDatasetURL(dataset.slug), title: dataset.name, content: dataset.name },
            { content: `${getDatasetLabel(dataset, 'Source')}: ${label || id}` },
          ]}
        />
      </header>

      <header className="container my-4">
        <h1>
          {getDatasetLabel(dataset, 'Source')}: {label || id}
        </h1>
      </header>

      <main className="container">
        <section className="row">
          <h2 className="mb-0">
            {textUnits.counts.textunits}{' '}
            {textUnits.counts.textunits > 1 ? dataset.textUnitLabelPlural : dataset.textUnitLabel}
          </h2>
          <span className="fs-5 text-muted mb-4">
            from {textUnits.counts.documents}{' '}
            {textUnits.counts.documents > 1 ? dataset.documentLabelPlural : dataset.documentLabel}
          </span>
          <InfiniteScroll
            list={({ children }) => <>{children}</>}
            bottom={() => <p>Loading ....</p>}
            loadData={fetchTextUnits}
            element={({ data }) => (
              <TextUnit className="mb-4" datasetSlug={dataset.slug} textUnit={data} noSourceBadge />
            )}
          />
        </section>

        {medias.length > 0 && (
          <section className="row mb-5">
            <h2 className="mb-4">
              {medias.length} {medias.length > 1 ? 'Medias' : 'Media'}
            </h2>
            <MediaGallery medias={medias} />
          </section>
        )}
      </main>
    </>
  );
};

export default SourcePage;
