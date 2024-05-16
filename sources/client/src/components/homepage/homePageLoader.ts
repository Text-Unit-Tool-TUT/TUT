import { makeLoader } from 'react-router-typesafe';

import { loadDatasets } from '../../core/api';

// export const homePageLoader: DataLoader<object, HomePagePayload> = async () => {
//   return { datasets: await loadDatasets() };
// };

export const homePageLoader = makeLoader(async () => ({ datasets: await loadDatasets() }));
