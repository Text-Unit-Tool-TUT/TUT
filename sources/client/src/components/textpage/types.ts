import { Components } from '../../generated/openapi';

export type TextPageParams = { dataset: string; documentId: string; unitId: string };
export type TextPagePayload = { document: Components.Schemas.FullDocument };
