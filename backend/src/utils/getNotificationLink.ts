/** @format */

export const getNotificationLink = (
  role: string,
  startupId: string,
): string => {
  switch (role) {
    case 'founder':
      return `/founder/dashboard/startups/views/${startupId}/collaboration`;
    case 'investor':
      return `/investor/dashboard/my-interest/collaboration/${startupId}`;
    case 'skiller':
      return `/skiller/collaboration/${startupId}`;
    default:
      return '/';
  }
};
