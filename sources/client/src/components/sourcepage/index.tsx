import { FC, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useLoaderData } from 'react-router-typesafe';

import { useDatasetContext } from '../../core/context';
import { getDatasetURL } from '../../core/router';
import TextUnitLight from '../data/TextUnitLight';
import NavBar from '../layout/NavBar';
import { sourcePageLoader } from './sourcePageLoader';

const SourcePage: FC = () => {
  const { dataset } = useDatasetContext();
  const {
    source: {
      source: { label, medias },
      textUnits,
    },
  } = useLoaderData<typeof sourcePageLoader>();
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

      <header className="container my-4 px-0">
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
              noSourceBadge
            />
          ))}
        </section>

        <section className="row">
          <h2 className="mb-4">
            {medias.length} {medias.length > 1 ? 'Medias' : 'Media'}
          </h2>
          {medias.map((media) => (
            <article className="mb-4" key={media.id}>
              <p className="m-0">{media.label}</p>
              <img src={media.filepath} alt={media.alt} />
            </article>
          ))}
        </section>
      </main>
    </>
  );
};

export default SourcePage;
