import type { AuthUser, Visibility } from '../../types/models';

export function isOwner(user: AuthUser | null): boolean {
  return Boolean(user && user.role === 'owner');
}

export function canViewItem(visibility: Visibility, user: AuthUser | null): boolean {
  if (visibility === 'public') {
    return true;
  }
  return isOwner(user);
}

export function filterVisibleItems<T extends { visibility: Visibility }>(
  items: T[],
  user: AuthUser | null,
): T[] {
  if (isOwner(user)) {
    return items;
  }
  return items.filter((item) => item.visibility === 'public');
}

export function assertOwnerAccess(user: AuthUser | null, action: string): void {
  if (!isOwner(user)) {
    throw new Error(`Yêu cầu quyền truy cập: cần tài khoản chủ sở hữu để ${action}.`);
  }
}
