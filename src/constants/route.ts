export const Routes = {
  SIGN_IN: '/sign-in',
  FORGOT_PASSWORD: '/forgot-password',
  PROFILE: '/profile',
  HOME: '/',

  // SYSTEM SETTING ROUTE
  SYSTEM_SETTINGS: '/system-settings',
  SYSTEM_SETTINGS_PERMISSIONS: '/system-settings/permissions',
  SYSTEM_SETTINGS_COMPANYS: '/system-settings/companys',
  // SCREEN
  SYSTEM_SETTINGS_SCREENS: '/system-settings/screens',
  SYSTEM_SETTINGS_SCREEN_CREATE: '/system-settings/screens/create',

  SYSTEM_SETTINGS_LOGS: '/system-settings/logs',
  SYSTEM_SETTINGS_ROLES: '/system-settings/roles',
  SYSTEM_SETTINGS_ROLE_USERS: '/system-settings/role-users',
  // USER
  SYSTEM_SETTINGS_USERS: '/system-settings/users',
  SYSTEM_SETTINGS_CREATE_USER: '/system-settings/users/create',

  // BASIC DATA ROUTE
  BASIC_DATA: '/basic-data',
  // COUNTRY
  BASIC_DATA_COUNTRY: '/basic-data/country',
  BASIC_DATA_COUNTRY_CREATE: '/basic-data/country/create',
  // DEPARTMENT
  BASIC_DATA_DEPARTMENT: '/basic-data/department',
  BASIC_DATA_DEPARTMENT_CREATE: '/basic-data/department/create',

  // MANAGEMENT TOUR
  MANAGEMENT_TOUR: '/management-tour',
  MANAGEMENT_TOUR_LIST: '/management-tour/tours',
  MANAGEMENT_TOUR_DETAIL: '/management-tour/tours/:tourId',
};
