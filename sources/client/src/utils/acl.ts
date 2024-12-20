import { DataSetEs, User } from '../types';

const USER_ROLES = ['serverAdmin', 'datasetAdmin', 'editor', 'reader'];

export function checkAcl(user: User | null, dataset: DataSetEs, role?: string): boolean {
  // Check ACL
  if (!dataset.isPublic) {
    // if private and no user => 401
    if (!user) return false;
    // if user is not linked to a dataset and it's not an admin => 403
    if (!user.datasets.map((d) => d.id).includes(dataset.id) && user.role !== 'serverAdmin')
      return false;

    if (role) {
      const neededAclLevel = USER_ROLES.indexOf(role) || USER_ROLES.length;
      const userAclLevel = USER_ROLES.findIndex((r) => r === user.role);
      if (userAclLevel > neededAclLevel) return false;
    }
  } else {
    if (!user) return false;
    if (role) {
      const neededAclLevel = USER_ROLES.indexOf(role) || USER_ROLES.length;
      const userAclLevel = USER_ROLES.findIndex((r) => r === user.role);
      if (userAclLevel > neededAclLevel) return false;
    }
  }

  return true;
}
