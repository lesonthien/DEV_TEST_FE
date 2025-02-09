export const Routes = {
  SIGN_IN: '/sign-in',
  FORGOT_PASSWORD: '/forgot-password',
  PROFILE: '/profile',
  HOME: '/dashboard',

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
  BASIC_DATA_DEPARTMENT: '/basic-data/dept',
  BASIC_DATA_DEPARTMENT_CREATE: '/basic-data/dept/create',

  // BANK
  BASIC_DATA_BANK: '/basic-data/bank',
  BASIC_DATA_BANK_CREATE: '/basic-data/bank/create',
  BASIC_DATA_BANK_UPDATE: '/basic-data/bank/{id}',

  // MARKET
  BASIC_DATA_MARKET: '/basic-data/regional-market',
  BASIC_DATA_MARKET_CREATE: '/basic-data/regional-market/create',

  // GIFT
  BASIC_DATA_GIFT: '/basic-data/gift',
  BASIC_DATA_GIFT_CREATE: '/basic-data/gift/create',

  // PLAN SALES
  BASIC_DATA_PLANED_SALE: '/basic-data/planned-sales',
  BASIC_DATA_PLANED_SALE_CREATE: '/basic-data/planned-sales/create',

  // CUSTOMER SOURCE
  BASIC_DATA_SOURCE: '/basic-data/source',
  BASIC_DATA_SOURCE_CREATE: '/basic-data/source/create',

  // CUSTOMER SOURCE
  BASIC_DATA_DESTICATION_ROUTE: '/basic-data/destination-route',

  // MANAGEMENT TOUR
  MANAGEMENT_TOUR: '/management-tour',
  // TOUR LIST
  MANAGEMENT_TOUR_LIST: '/management-tour/tours',
  MANAGEMENT_TOUR_DETAIL: '/management-tour/tours/:tourId',
  // BANK PAYMENT
  MANAGEMENT_TOUR_BANK_PAYMENT_INFORMATION: '/management-tour/bank-payment-information',
};
