import { FC } from 'react';
import { useLoaderData } from 'react-router-dom';

import { getDatasetURL } from '../../core/router';
import NavBar from '../layout/NavBar';
import { HomePagePayload } from './types';

const HomePage: FC = () => {
  const { datasets } = useLoaderData() as HomePagePayload;

  return (
    <>
      <NavBar currentPage="datasets" />

      <header className="container my-4">
        <h1>Welcome to TUT</h1>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec at enim tempor, pretium sem
          at, mollis ligula. Aliquam at nulla vel tortor feugiat elementum. Morbi scelerisque at
          quam id scelerisque. Praesent iaculis et sapien at venenatis. Ut porta convallis nisi quis
          vulputate. Proin sit amet efficitur mi. Maecenas luctus ac ante at maximus. Nunc mollis
          lorem nulla, eu tristique ex interdum ut. Nullam quis fringilla justo. Curabitur in sem
          risus. Fusce eget leo at neque fringilla placerat. Curabitur at blandit leo. Lorem ipsum
          dolor sit amet, consectetur adipiscing elit. Maecenas egestas mauris nec odio ultricies
          semper.
        </p>
        <p>
          Fusce sed risus porta, vestibulum dolor id, blandit dolor. In fringilla arcu in nunc
          posuere cursus. Nunc viverra, magna id finibus fringilla, dui sem imperdiet libero, quis
          vestibulum dui justo id dolor. In erat nisi, pretium in semper non, mattis id turpis.
          Vivamus a orci ipsum. Cras vel sapien finibus, tristique sapien sit amet, posuere leo.
          Donec non placerat augue. In in diam et nisl rutrum convallis. Fusce id aliquam dui. Fusce
          malesuada lectus ut est finibus pretium. Nulla facilisi. Duis facilisis urna at orci
          lacinia luctus.
        </p>
      </header>

      <br />

      <main className="container">
        <div className="row">
          <h2>All available datasets</h2>
          {datasets.map((dataset) => (
            <div key={dataset.id} className="col-sm-6 mb-3">
              <div className="card">
                <h5 className="card-header small">Dataset</h5>
                <div className="card-body">
                  <h5 className="card-title">{dataset.label || dataset.id}</h5>
                  {dataset.description && (
                    <p className="card-text">
                      With supporting text below as a natural lead-in to additional content.
                    </p>
                  )}
                  <a href={getDatasetURL(dataset.id)} className="btn btn-primary small">
                    Start exploring
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </>
  );
};

export default HomePage;
