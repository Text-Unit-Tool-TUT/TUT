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

export function getTextUnitURL(dataset: string, unitId: string) {
  return `/${dataset}/text/${unitId}`;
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
      path: getTextUnitURL(':dataset', ':unitId'),
      element: <TextPage />,
      loader: (params) => textPageLoader(ctx, params),
    },
  ]);
}
