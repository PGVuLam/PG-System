import test from 'node:test';
import assert from 'node:assert/strict';
import { assertOwnerAccess, canViewItem, filterVisibleItems } from './visibility';
import type { AuthUser } from '../../types/models';

const ownerUser: AuthUser = {
  id: 'owner-1',
  email: 'owner@example.com',
  displayName: 'Owner',
  role: 'owner',
  isDemoSession: false,
};

const visitorUser: AuthUser = {
  id: 'vis-1',
  email: 'visitor@example.com',
  displayName: 'Visitor',
  role: 'visitor',
  isDemoSession: false,
};

test('private items are hidden from unauthenticated and visitor users', () => {
  assert.equal(canViewItem('public', null), true);
  assert.equal(canViewItem('private', null), false);
  assert.equal(canViewItem('private', visitorUser), false);
  assert.equal(canViewItem('private', ownerUser), true);
});

test('filterVisibleItems strips private records for non-owners', () => {
  const rows = [
    { id: '1', visibility: 'public' as const },
    { id: '2', visibility: 'private' as const },
  ];
  assert.equal(filterVisibleItems(rows, null).length, 1);
  assert.equal(filterVisibleItems(rows, visitorUser).length, 1);
  assert.equal(filterVisibleItems(rows, ownerUser).length, 2);
});

test('assertOwnerAccess throws for non-owners', () => {
  assert.throws(() => assertOwnerAccess(null, 'delete projects'));
  assert.throws(() => assertOwnerAccess(visitorUser, 'update settings'));
  assert.doesNotThrow(() => assertOwnerAccess(ownerUser, 'save projects'));
});
