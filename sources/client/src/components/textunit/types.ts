import { TextUnitEs } from '../../types';

export type TextUnitProps = {
  datasetSlug: string;
  textUnit: TextUnitEs;
  noSourceBadge?: boolean;
  noDocumentBadge?: boolean;
  noCollectionBadge?: boolean;
  noLinks?: boolean;
};
