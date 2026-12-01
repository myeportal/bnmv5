import type { Role } from './types';

export type SessionUser = {
  id: string;
  name: string;
  role: Role;
  scopes: string[];
};

export const demoSession: SessionUser = {
  id: 'mem_1',
  name: 'Founding Father',
  role: 'superuser',
  scopes: [
    'media.read',
    'media.write',
    'communities.manage',
    'members.manage',
    'campaigns.manage',
    'token.manage',
    'settings.manage',
    'workflows.manage',
  ],
};

const roleRank: Record<Role, number> = {
  member: 1,
  moderator: 2,
  advertiser: 3,
  editor: 4,
  community_owner: 5,
  admin: 6,
  superuser: 7,
};

export function hasMinimumRole(current: Role, required: Role) {
  return roleRank[current] >= roleRank[required];
}

export function canAccessScope(user: SessionUser, scope: string) {
  return user.role === 'superuser' || user.scopes.includes(scope);
}
