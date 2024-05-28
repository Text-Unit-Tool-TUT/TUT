import { createBrowserRouter } from 'react-router-dom';

import Dataset from '../components/dataset';
import DocumentPage from '../components/documentpage';
import { documentPageLoader } from '../components/documentpage/documentPageLoader';
import HomePage from '../components/homepage';
import { homePageLoader } from '../components/homepage/homePageLoader';
import { AppContextType } from './context';

export function getDatasetURL(dataset: string) {
  return `/${dataset}`;
}

export function getDocumentURL(dataset: string, document: string) {
  return `/${dataset}/document/${document}`;
}

export function getTextUnitURL(dataset: string, document: string, unitId?: string) {
  return `${getDocumentURL(dataset, document)}/textunit/${unitId}`;
}

export function getRouter(_ctx: AppContextType) {
  return createBrowserRouter([
    {
      path: '/',
      element: <HomePage />,
      loader: homePageLoader,
    },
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
  ]);
}
