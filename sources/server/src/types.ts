import { DocumentEs, TextUnitEs } from '@tut/admin/core/types';

export interface FullDocument {
  document: DocumentEs;
  textUnits: TextUnitEs[];
}

export interface Dataset {
  id: string;
  name: string;
  slug: string;
  status: string;
  // Unused fields:
  originalData_filesize?: unknown;
  originalData_filename?: unknown;
  extraFieldsSchema?: unknown;
  importLog?: unknown;
}

export { DocumentEs, TextUnitEs };
