import type { NavigationProps } from '@keystone-6/core/admin-ui/components';
import { ListNavItems, NavItem, NavigationContainer } from '@keystone-6/core/admin-ui/components';

export function CustomNavigation({ lists, authenticatedItem }: NavigationProps) {
  return (
    <NavigationContainer authenticatedItem={authenticatedItem}>
      <NavItem href="/">Dashboard</NavItem>
      <NavItem href="/data-tasks">Tasks</NavItem>
      <ListNavItems lists={lists} />
      <NavItem href="/table-to-tut">Prepare CSV</NavItem>
    </NavigationContainer>
  );
}
