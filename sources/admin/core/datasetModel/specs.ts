// order in MODEL_NAMES must follow database insertion strategy: leaf first to respect foreign key constraints
export const MODEL_NAMES = ['Document', 'TextUnit'] as const;
export const MODEL_NAMES_STR = MODEL_NAMES as unknown as string[];
export type ModelNames = (typeof MODEL_NAMES)[number]; //TODO: mode models

export const MANDATORY_MODEL_FIELDS: Record<ModelNames, string[]> = {
  TextUnit: [
    'id',
    'label',
    'content',
    //'source_id',
    'document_id',
    //'tags',
    //'media_ids',
    'indexInDocument',
    //'parent_id',
  ],
  Document: [
    'id',
    //'collection_id',
    'label',
    //'media_ids'
  ],
};
