// Helper types:
import { AppContextType } from './core/context';

export type DataLoader<Params, Payload> = (
  ctx: AppContextType,
  input: { params: Partial<Params> },
) => Promise<Payload>;
