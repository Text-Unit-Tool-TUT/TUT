// Helper types:
import { AppContextType } from './core/context';
import type { components } from './generated/openapi';

export type DataLoader<Params, Payload> = (
  ctx: AppContextType,
  input: { params: Partial<Params> },
) => Promise<Payload>;

export type TextUnitEs = components['schemas']['TextUnitEs'];
export type DocumentEs = components['schemas']['DocumentEs'];
