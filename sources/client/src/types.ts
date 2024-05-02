// Helper types:
import { AppContextType } from './core/context';

export type DataLoader<Params, Payload> = (
  ctx: AppContextType,
  input: { params: Partial<Params> },
) => Promise<Payload>;

// Business specific data types:
export interface Dataset {
  id: string;
  label?: string;
  description?: string;
  textUnitsCount?: number;
}

export interface TextUnit {
  id: string;
  label: string;
  content: string;
  vector: number[];
  document: string;
  source: string;
  parent?: string;
  tags?: string[];
}
