// eslint-disable-next-line import/no-anonymous-default-export
export default {
  LOCAL_API_PREFIX: '/api',
  LOCAL_API_PREFIX_AUTH: '/authenticated',
  SIGN_IN: '/sign-in',
  AGENCIES_REGISTER: '/agencies/register',
  SIGN_OUT: '/logout',
  SIGN_UP: '/sign-up',
  PROFILE: '/users/my-profile',
  REFRESH: '/token-refresh',

  // SYSTEM SETTINGS
  SYSTEM_SETTINGS: '/system-settings',
  // SCREEN
  SYSTEM_SETTINGS_GET_LIST_SCREEN: '/system-settings/objm',
  SYSTEM_SETTINGS_CREATE_SCREEN: '/system-settings/objm',
  // ROLE SAFE
  SYSTEM_SETTINGS_GET_PERMISSION_SCREEN_BY_ROLE:
    '/system-settings/role-safe/permission-by-screen-no/{objNo}',
  SYSTEM_SETTINGS_UPDATE_PERMISSION_SCREEN_BY_ROLE: '/system-settings/role-safe/{id}/{objNo}',
  // COMPANY
  SYSTEM_SETTINGS_GET_LIST_COMPANY: '/system-settings/factm',
  SYSTEM_SETTINGS_GET_LIST_COMPANY_BRANCH: '/system-settings/branch',
  // ROLE
  SYSTEM_SETTINGS_GET_LIST_ROLE: '/system-settings/role',
  // ROLE_USER
  SYSTEM_SETTINGS_GET_LIST_ROLE_USER: '/system-settings/role-user',
  // USER
  SYSTEM_SETTINGS_GET_LIST_USER: '/users',
  SYSTEM_SETTINGS_CREATE_USER: '/users/create',

  // BASIC DATA
  // COUNTRY
  BASIC_DATA_GET_LIST_COUNTRY: '/basic-data/country',
  BASIC_DATA_CREATE_COUNTRY: '/basic-data/country',
  BASIC_DATA_UPDATE_COUNTRY: '/basic-data/country/{id}',

  // DEPT
  BASIC_DATA_GET_LIST_DEPT: '/basic-data/dept',
  BASIC_DATA_CREATE_DEPT: '/basic-data/dept',

  // BANK
  BASIC_DATA_GET_LIST_BANK: '/basic-data/bank',
  BASIC_DATA_CREATE_BANK: '/basic-data/bank',
  BASIC_DATA_UPDATE_BANK: '/basic-data/bank/{id}',
  BASIC_DATA_DELETE_BANK: '/basic-data/bank/{id}',
  BASIC_DATA_GET_DETAIL_BANK: '/basic-data/bank/{id}',

  // MARKET
  BASIC_DATA_GET_LIST_MARKET: '/basic-data/market',
  BASIC_DATA_CREATE_MARKET: '/basic-data/market',

  // GIFT
  BASIC_DATA_GET_LIST_GIFT: '/basic-data/gift',
  BASIC_DATA_CREATE_GIFT: '/basic-data/gift',

  // PLANNED_SALES
  BASIC_DATA_GET_LIST_PLANNED_SALES: '/basic-data/planned-sales',
  BASIC_DATA_CREATE_PLANNED_SALES: '/basic-data/planned-sales',

  // CUSTOMER_SOURCE
  BASIC_DATA_GET_LIST_CUSTOMER_SOURCE: '/basic-data/source',
  BASIC_DATA_CREATE_CUSTOMER_SOURCE: '/basic-data/source',

  // MANAGEMENT TOUR
  // DESTINATION
  MANAGEMENT_TOUR_GET_LIST_DESTINATION: '/tour-retail/destination-route',
  // TOUR
  MANAGEMENT_TOUR_GET_LIST_TOUR: '/tour-retail/tour/combined-data',
  MANAGEMENT_TOUR_COPY_MOVE_TOUR: '/tour-retail/copy-move-tour',
  MANAGEMENT_TOUR_GET_DETAIL_TOUR: '/tour-retail-detail/determine-selling-price/{tourId}',
  MANAGEMENT_TOUR_GET_CUSTOMER_BOOK_TOUR: '/tour-retail-detail/customer-book-list/{tourId}}',
  MANAGEMENT_TOUR_GET_CUSTOMER_ORDER_TOUR: '/tour-retail-detail/customer-order-list/{tourId}}',
};
