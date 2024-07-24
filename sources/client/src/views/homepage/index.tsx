import { DocumentRenderer } from '@keystone-6/document-renderer';
import { FC } from 'react';
import { Link } from 'react-router-dom';
import { useLoaderData } from 'react-router-typesafe';

import NavBar from '../../components/layout/NavBar';
import { getDatasetURL } from '../../core/router';
import { homePageLoader } from './homePageLoader';

const HomePage: FC = () => {
  const { datasets, content } = useLoaderData<typeof homePageLoader>();

  return (
    <>
      <NavBar currentPage="datasets" />

      <header className="container my-4">
        <DocumentRenderer document={content} />
      </header>

      <br />

      {datasets.length > 0 && (
        <main className="container">
          <div className="row">
            <h2>All available datasets</h2>
            {datasets.map((dataset) => (
              <div key={dataset.id} className="col-sm-6 mb-3">
                <div className="card">
                  <h5 className="card-header small">Dataset</h5>
                  <div className="card-body">
                    <h5 className="card-title">{dataset.name || dataset.slug}</h5>
                    <Link to={getDatasetURL(dataset.slug, '*')} className="btn btn-primary small">
                      Start exploring
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>
      )}
    </>
  );
};

export default HomePage;
