export const STUDENT_TABS = [
  'profile',
  'wishlist',
  'history',
  'security',
] as const;
export type StudentTab = (typeof STUDENT_TABS)[number];
