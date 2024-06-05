import { DataSetEs } from '../types';

export function getDatasetLabel(
  dataset: DataSetEs,
  name: 'TextUnit' | 'Document' | 'Source' | 'Collection' | string,
  plural = false,
): string {
  const fixedCase = name.charAt(0).toLowerCase() + name.slice(1);
  return `${dataset[`${fixedCase}Label${plural ? 'Plural' : ''}` as keyof DataSetEs] || name}`;
}
