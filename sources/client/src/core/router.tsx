import { createBrowserRouter } from 'react-router-dom';

import Dataset from '../components/dataset';
import HomePage from '../components/homepage';
import { homePageLoader } from '../components/homepage/homePageLoader';
import TextPage from '../components/textpage';
import { textPageLoader } from '../components/textpage/textPageLoader';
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

export function getRouter(ctx: AppContextType) {
  return createBrowserRouter([
    {
      path: '/',
      element: <HomePage />,
      loader: (params) => homePageLoader(ctx, params),
    },
    {
      path: getDatasetURL(':dataset'),
      element: <Dataset />,
    },
    {
      path: getTextUnitURL(':dataset', ':documentId', ':unitId'),
      element: <TextPage />,
      loader: (params) => textPageLoader(ctx, params),
    },
  ]);
}
