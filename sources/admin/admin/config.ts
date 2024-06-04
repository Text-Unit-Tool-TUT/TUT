import type { AdminConfig } from '@keystone-6/core/types';

import { CustomNavigation } from '../core/components/CustomNavigation';

export const components: AdminConfig['components'] = {
  Navigation: CustomNavigation,
};
