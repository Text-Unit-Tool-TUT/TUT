import { createBrowserRouter, redirect } from 'react-router-dom';

import { Error as ErrorComponent } from '../components/error';
import AboutPage from '../views/aboutpage';
import { aboutPageLoader } from '../views/aboutpage/aboutPageLoader';
import { ChatPage } from '../views/chatpage';
import CollectionPage from '../views/collectionpage';
import { collectionPageLoader } from '../views/collectionpage/collectionPageLoader';
import { datasetLoader } from '../views/datasetpage/datasetLoader';
import DatasetPage from '../views/datasetpage/index';
import DatasetLayout from '../views/datasetpage/layout';
import DocumentPage from '../views/documentpage';
import { documentPageLoader } from '../views/documentpage/documentPageLoader';
import HomePage from '../views/homepage';
import { homePageLoader } from '../views/homepage/homePageLoader';
import SourcePage from '../views/sourcepage';
import { sourcePageLoader } from '../views/sourcepage/sourcePageLoader';
import { loadTextUnit } from './api';

export function getDatasetURL(datasetSlug: string, search?: string) {
  return `/${datasetSlug}${search ? `?${search}` : ''}`;
}

export function getDatasetChatbotURL(datasetSlug: string) {
  return `/${datasetSlug}/chatbot`;
}
export function getDocumentURL(dataset: string, document: string) {
  return `/${dataset}/document/${document}`;
}

export function getTextUnitURL(dataset: string, document: string, unitId?: string) {
  return `${getDocumentURL(dataset, document)}/textunit/${unitId}`;
}
export function getTextUnitRedirectURL(dataset: string, unitId?: string) {
  return `/${dataset}/textunit/${unitId}`;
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
      errorElement: <ErrorComponent />,
      element: <HomePage />,
    },
    {
      path: '/about',
      loader: aboutPageLoader,
      errorElement: <ErrorComponent />,
      element: <AboutPage />,
    },
    {
      path: getDatasetURL(':datasetSlug'),
      loader: datasetLoader,
      errorElement: <ErrorComponent />,
      element: <DatasetLayout />,
      children: [
        {
          path: getDatasetURL(':datasetSlug'),
          element: <DatasetPage />,
        },
        {
          path: getDatasetChatbotURL(':datasetSlug'),
          element: <ChatPage />,
        },
        {
          path: getDatasetURL(':datasetSlug'),
          element: <CollectionPage />,
          loader: collectionPageLoader,
        },
        {
          path: getDocumentURL(':datasetSlug', ':documentId'),
          element: <DocumentPage />,
          loader: documentPageLoader,
        },
        {
          path: getTextUnitRedirectURL(':datasetSlug', ':textUnitId'),
          loader: async ({ params: { datasetSlug, textUnitId } }) => {
            if (!datasetSlug) throw new Error('Required dataset slug is missing');
            if (!textUnitId) throw new Error('Required textunit ID is missing');
            const textUnit = await loadTextUnit({ datasetSlug, textUnitId });
            console.log(
              'redirect to',
              getTextUnitURL(datasetSlug, textUnit.document.id, textUnitId),
            );
            return redirect(getTextUnitURL(datasetSlug, textUnit.document.id, textUnitId));
          },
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
