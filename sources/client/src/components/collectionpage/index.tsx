import { FC, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useLoaderData } from 'react-router-typesafe';

import { useDatasetContext } from '../../core/context';
import { getDatasetURL } from '../../core/router';
import { MediaGallery } from '../MediaGallery';
import NavBar from '../layout/NavBar';
import { TextUnitLight } from '../textunit/TextUnitLight';
import { collectionPageLoader } from './collectionPageLoader';

const CollectionPage: FC = () => {
  const { dataset } = useDatasetContext();
  const {
    collection: {
      collection: { label, medias },
      textUnits,
    },
  } = useLoaderData<typeof collectionPageLoader>();
  const docsCounts = useMemo(
    () => new Set(textUnits.map((tu) => tu.document.id)).size,
    [textUnits],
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
            {textUnits.length}{' '}
            {textUnits.length > 1 ? dataset.textUnitLabelPlural : dataset.textUnitLabel}
          </h2>
          <span className="fs-5 text-muted mb-4">
            from {docsCounts} {docsCounts > 1 ? dataset.documentLabelPlural : dataset.documentLabel}
          </span>
          {textUnits.map((textUnit) => (
            <TextUnitLight
              datasetSlug={dataset.slug}
              textUnit={textUnit}
              key={textUnit.id}
              noCollectionBadge
            />
          ))}
        </section>

        <section className="row mb-5">
          <h2 className="mb-4">
            {medias.length} {medias.length > 1 ? 'Medias' : 'Media'}
          </h2>
          <MediaGallery medias={medias} />
        </section>
      </main>
    </>
  );
};

export default CollectionPage;
