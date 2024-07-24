import { FC, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useLoaderData } from 'react-router-typesafe';

import InfiniteScroll from '../../components/InfiniteList';
import { MediaGallery } from '../../components/MediaGallery';
import NavBar from '../../components/layout/NavBar';
import { TextUnitLight } from '../../components/textunit/TextUnitLight';
import { loadCollection } from '../../core/api';
import { useDatasetContext } from '../../core/context';
import { getDatasetURL } from '../../core/router';
import { collectionPageLoader } from './collectionPageLoader';

const CollectionPage: FC = () => {
  const { dataset } = useDatasetContext();
  const {
    collection: {
      collection: { id, label, medias },
      textUnits,
    },
  } = useLoaderData<typeof collectionPageLoader>();

  const fetchTextUnits = useCallback(
    async (from: number) => {
      const resp = await loadCollection({
        datasetSlug: dataset.slug,
        collectionId: id,
        from,
        size: 3,
      });
      return { data: resp.textUnits.values, total: resp.textUnits.counts.textunits };
    },
    [dataset.slug, id],
  );

  return (
    <>
      <NavBar fluid currentPage="datasets" />

      <header className="container-fluid my-4">
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb">
            <li className="breadcrumb-item">
              <Link to="/">root</Link>
            </li>
            <li className="breadcrumb-item">
              <Link to={getDatasetURL(dataset.slug)}>{dataset.name}</Link>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              {label}
            </li>
          </ol>
        </nav>
      </header>

      <header className="container my-4">
        <h1>{label}</h1>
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
              <TextUnitLight datasetSlug={dataset.slug} textUnit={data} noSourceBadge />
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

export default CollectionPage;
