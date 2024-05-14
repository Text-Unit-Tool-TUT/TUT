import { loadDocument } from '../../core/api';
import { DataLoader } from '../../types';
import { TextPageParams, TextPagePayload } from './types';

export const textPageLoader: DataLoader<TextPageParams, TextPagePayload> = async (
  _context,
  { params: { dataset, documentId } },
) => {
  if (!dataset) throw new Error('Required dataset slug is missing');
  if (!documentId) throw new Error('Required document ID is missing');

  return { document: await loadDocument({ dataset, documentId }) };
};
