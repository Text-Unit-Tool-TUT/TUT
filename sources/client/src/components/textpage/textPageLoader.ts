import { loadTextUnit } from '../../core/elastic';
import { DataLoader } from '../../types';
import { TextPageParams, TextPagePayload } from './types';

export const textPageLoader: DataLoader<TextPageParams, TextPagePayload> = async (
  { esClient },
  { params: { dataset, unitId } },
) => {
  if (!dataset) throw new Error('Required dataset slug is missing');
  if (!unitId) throw new Error('Required text unit ID is missing');

  return { textUnit: await loadTextUnit(esClient, { dataset, unitId }) };
};
