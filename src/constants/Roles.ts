export const USER_ROLES = {
  GUEST: 'guest',
  CLIENT: 'client',
  PROVIDER: 'provider',
} as const;

export type UserRole = typeof USER_ROLES[keyof typeof USER_ROLES];

export const ROLE_PERMISSIONS = {
  [USER_ROLES.GUEST]: ['browse', 'view_services'],
  [USER_ROLES.CLIENT]: ['browse', 'view_services', 'book_services', 'manage_bookings'],
  [USER_ROLES.PROVIDER]: ['browse', 'view_services', 'provide_services', 'manage_services', 'view_earnings'],
} as const;