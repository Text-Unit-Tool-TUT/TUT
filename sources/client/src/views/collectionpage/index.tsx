import { FC, useCallback } from 'react';
import { FaHome } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { useLoaderData } from 'react-router-typesafe';

import InfiniteScroll from '../../components/InfiniteList';
import { MediaGallery } from '../../components/MediaGallery';
import NavBar from '../../components/layout/NavBar';
import { TextUnit } from '../../components/textunit/TextUnit';
import { loadCollection } from '../../core/api';
import { useDatasetContext } from '../../core/context';
import { getDatasetURL } from '../../core/router';
import { getDatasetLabel } from '../../utils/translate';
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
              <Link to="/" title="TUT Welcome">
                <FaHome />
              </Link>
            </li>
            <li className="breadcrumb-item">
              <Link to={getDatasetURL(dataset.slug)}>{dataset.name}</Link>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              {getDatasetLabel(dataset, 'Collection')}: {label}
            </li>
          </ol>
        </nav>
      </header>

      <header className="container my-4">
        <h1>
          {getDatasetLabel(dataset, 'Collection')}: {label}
        </h1>
      </header>

      <main className="container">
        <section className="row">
          <h2 className="mb-4">
            {textUnits.counts.textunits}{' '}
            {textUnits.counts.textunits > 1 ? dataset.textUnitLabelPlural : dataset.textUnitLabel}
            <span className="fs-5 fst-italic text-muted ">
              &nbsp; from {textUnits.counts.documents}{' '}
              {textUnits.counts.documents > 1 ? dataset.documentLabelPlural : dataset.documentLabel}
            </span>
          </h2>

          <InfiniteScroll
            list={({ children }) => <>{children}</>}
            bottom={() => <p>Loading ....</p>}
            loadData={fetchTextUnits}
            element={({ data }) => (
              <TextUnit
                className="mb-4"
                datasetSlug={dataset.slug}
                textUnit={data}
                noCollectionBadge
              />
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
