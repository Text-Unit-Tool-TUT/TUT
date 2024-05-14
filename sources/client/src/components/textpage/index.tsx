import { FC } from 'react';
import { useParams } from 'react-router';
import { Link, useLoaderData } from 'react-router-dom';

import { getDatasetURL } from '../../core/router';
import TextUnitFull from '../data/TextUnitFull';
import NavBar from '../layout/NavBar';
import { TextPagePayload } from './types';

const TextPage: FC = () => {
  const { dataset = '' } = useParams();
  const {
    document: { document, textUnits },
  } = useLoaderData() as TextPagePayload;

  return (
    <>
      <NavBar currentPage="datasets" />

      <header className="container my-4">
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb">
            <li className="breadcrumb-item">
              <Link to="/">root</Link>
            </li>
            <li className="breadcrumb-item">
              <Link to={getDatasetURL(dataset)}>{dataset}</Link>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              {document.id}
            </li>
          </ol>
        </nav>
      </header>

      <main className="container">
        <section className="row">
          {textUnits.map((textUnit) => (
            <TextUnitFull key={textUnit.id} dataset={dataset} textUnit={textUnit} />
          ))}
        </section>
      </main>
    </>
  );
};

export default TextPage;
