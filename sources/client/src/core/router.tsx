import { createBrowserRouter } from 'react-router-dom';

import Index from '../components/homepage';
import TextPage from '../components/textpage';
import { textPageLoader } from '../components/textpage/textPageLoader';
import { AppContextType } from './context';

export function getHomePageURL(dataset: string) {
  return `/${dataset}`;
}

export function getTextUnitURL(dataset: string, unitId: string) {
  return `/${dataset}/text/${unitId}`;
}

export function getRouter(ctx: AppContextType) {
  return createBrowserRouter([
    {
      path: getHomePageURL(':dataset'),
      element: <Index />,
    },
    {
      path: getTextUnitURL(':dataset', ':unitId'),
      element: <TextPage />,
      loader: (params) => textPageLoader(ctx, params),
    },
  ]);
}
