import { AuthContextType } from './context';

export type User = NonNullable<AuthContextType['user']>;
export * from './useAuth';
