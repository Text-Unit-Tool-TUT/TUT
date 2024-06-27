import { createBrowserRouter } from 'react-router-dom';

import AboutPage from '../components/aboutpage';
import { aboutPageLoader } from '../components/aboutpage/aboutPageLoader';
import CollectionPage from '../components/collectionpage';
import { collectionPageLoader } from '../components/collectionpage/collectionPageLoader';
import Dataset from '../components/dataset';
import DatasetRoot from '../components/dataset/DatasetRoot';
import { datasetLoader } from '../components/dataset/datasetLoader';
import DocumentPage from '../components/documentpage';
import { documentPageLoader } from '../components/documentpage/documentPageLoader';
import { Error } from '../components/error';
import HomePage from '../components/homepage';
import { homePageLoader } from '../components/homepage/homePageLoader';
import SourcePage from '../components/sourcepage';
import { sourcePageLoader } from '../components/sourcepage/sourcePageLoader';

export function getDatasetURL(datasetSlug: string, search?: string) {
  return `/${datasetSlug}${search ? `?${search}` : ''}`;
}

export function getDocumentURL(dataset: string, document: string) {
  return `/${dataset}/document/${document}`;
}

export function getTextUnitURL(dataset: string, document: string, unitId?: string) {
  return `${getDocumentURL(dataset, document)}/textunit/${unitId}`;
}

export function getSourceURL(dataset: string, source: string) {
  return `/${dataset}/source/${source}`;
}

export function getCollectionURL(dataset: string, collection: string) {
  return `/${dataset}/collection/${collection}`;
}

export function getRouter() {
  return createBrowserRouter([
    {
      path: '/',
      loader: homePageLoader,
      errorElement: <Error />,
      element: <HomePage />,
    },
    {
      path: '/about',
      loader: aboutPageLoader,
      errorElement: <Error />,
      element: <AboutPage />,
    },
    {
      path: getDatasetURL(':datasetSlug'),
      loader: datasetLoader,
      errorElement: <Error />,
      element: <DatasetRoot />,
      children: [
        {
          path: getDatasetURL(':datasetSlug'),
          element: <Dataset />,
        },
        {
          path: getDocumentURL(':datasetSlug', ':documentId'),
          element: <DocumentPage />,
          loader: documentPageLoader,
        },
        {
          path: getTextUnitURL(':datasetSlug', ':documentId', ':unitId'),
          element: <DocumentPage />,
          loader: documentPageLoader,
        },
        {
          path: getSourceURL(':datasetSlug', ':sourceId'),
          element: <SourcePage />,
          loader: sourcePageLoader,
        },
        {
          path: getCollectionURL(':datasetSlug', ':collectionId'),
          element: <CollectionPage />,
          loader: collectionPageLoader,
        },
      ],
    },
  ]);
}
