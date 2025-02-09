import { Role } from './systemSettings/role';

export type UserProfile = {
  profile: UserInfo;
  permission: Permission;
};

export type UserInfo = {
  id: number;
  fullname: string;
  email: string;
  phone: null;
  username: string;
  state: number;
  uid: number;
  note: string;
  role: string;
  factNo?: string;
};

export type UserRecord = UserInfo & {
  roleInfo?: Role;
};

export type Permission = {
  role: string;
  permissions: {
    module: string;
    actions: ActionEnum[];
  }[];
};

export enum UserRole {
  SELLER = 'seller',
  AGENCY = 'agency',
  ADMIN = 'admin',
  SUPER_ADMIN = 'super_admin',
}

export enum ScreenName {
  // DASHBOARD_MODULE
  DASHBOARD = 'dashboard',
  DASHBOARD_PAGE = 'dashboard.page',

  // SYSTEM_SETTING_MODULE
  SYSTEM_SETTINGS = 'system_settings',
  SYSTEM_SETTINGS_PERMISSIONS = 'system_settings.permissions',
  SYSTEM_SETTINGS_LIST_COMPANYS = 'system_settings.companys',
  SYSTEM_SETTINGS_SCREENS = 'system_settings.screens',
  SYSTEM_SETTINGS_LOGS = 'system_settings.logs',
  SYSTEM_SETTINGS_ROLES = 'system_settings.roles',
  SYSTEM_SETTINGS_ROLE_USERS = 'system_settings.role_users',
  SYSTEM_SETTINGS_USERS = 'system_settings.users',
  SYSTEM_SETTINGS_BRANCH = 'system_settings.branchs',

  // BASIC_DATA_MODULE
  BASIC_DATA = 'basic_data',
  BASIC_DATA_BANK = 'basic_data.bank',
  BASIC_DATA_GIFT = 'basic_data.gift',
  BASIC_DATA_PLAN = 'basic_data.planned_sales',
  BASIC_DATA_MARKET = 'basic_data.regional_market',
  BASIC_DATA_COUNTRY = 'basic_data.country',
  BASIC_DATA_DEPARTMENT = 'basic_data.department',
  BASIC_DATA_CUSTOMER_SOURCE = 'basic_data.customer_source',
  BASIC_DATA_DESTINATION_ROUTE = 'basic_data.destination_route',

  // MANAGEMENT_TOUR
  MANAGEMENT_TOUR = 'managenment_tour',
  //TOUR LIST
  MANAGEMENT_TOUR_LIST = 'managenment_tour.tour_list',
  // BANK PAYMENT INFORMATION
  MANAGEMENT_TOUR_BANK_PAYMENT_INFORMATION = 'managenment_tour.bank_payment_information',
}

export const ScreenOptions = [
  { value: ScreenName.DASHBOARD, label: 'Dashboard' },
  { value: ScreenName.DASHBOARD_PAGE, label: 'Dashboard Page' },

  { value: ScreenName.SYSTEM_SETTINGS, label: 'System Settings' },
  { value: ScreenName.SYSTEM_SETTINGS_PERMISSIONS, label: 'System Settings Permissions' },
  { value: ScreenName.SYSTEM_SETTINGS_LIST_COMPANYS, label: 'System Settings Companys' },
  { value: ScreenName.SYSTEM_SETTINGS_SCREENS, label: 'System Settings Screens' },
  { value: ScreenName.SYSTEM_SETTINGS_LOGS, label: 'System Settings Logs' },
  { value: ScreenName.SYSTEM_SETTINGS_ROLES, label: 'System Settings Roles' },
  { value: ScreenName.SYSTEM_SETTINGS_ROLE_USERS, label: 'System Settings Role Users' },
  { value: ScreenName.SYSTEM_SETTINGS_USERS, label: 'System Settings Users' },
  { value: ScreenName.SYSTEM_SETTINGS_BRANCH, label: 'System Settings Branchs' },

  { value: ScreenName.BASIC_DATA, label: 'Basic Data' },
  { value: ScreenName.BASIC_DATA_BANK, label: 'Basic Bank' },
  { value: ScreenName.BASIC_DATA_GIFT, label: 'Basic Gift' },
  { value: ScreenName.BASIC_DATA_PLAN, label: 'Basic Planned Sales' },
  { value: ScreenName.BASIC_DATA_COUNTRY, label: 'Basic Country' },
  { value: ScreenName.BASIC_DATA_DEPARTMENT, label: 'Basic Department' },
  { value: ScreenName.BASIC_DATA_MARKET, label: 'Basic Regional market' },
  { value: ScreenName.BASIC_DATA_CUSTOMER_SOURCE, label: 'Basic Customer Source' },
  { value: ScreenName.BASIC_DATA_DESTINATION_ROUTE, label: 'Basic Destination Route' },

  { value: ScreenName.MANAGEMENT_TOUR, label: 'Management Tour' },
  { value: ScreenName.MANAGEMENT_TOUR_LIST, label: 'Management Tour List' },
  {
    value: ScreenName.MANAGEMENT_TOUR_BANK_PAYMENT_INFORMATION,
    label: 'Management Tour Bank Payment Information',
  },
];

export enum ActionEnum {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  PRINT = 'print',
  READ = 'read',
  ALL = 'all',
  COPY = 'copy',
  CUT = 'cut',
}

export const ActionForModules = {
  ALL: [
    ActionEnum.ALL,
    ActionEnum.CREATE,
    ActionEnum.UPDATE,
    ActionEnum.DELETE,
    ActionEnum.PRINT,
    ActionEnum.READ,
    ActionEnum.COPY,
    ActionEnum.CUT,
  ],
  CREATE: [ActionEnum.CREATE],
  CREATE_UPDATE: [ActionEnum.CREATE, ActionEnum.UPDATE],
  CREATE_UPDATE_DELETE: [ActionEnum.CREATE, ActionEnum.UPDATE, ActionEnum.DELETE],
};

export const permissions: Permission[] = [
  {
    role: UserRole.SUPER_ADMIN,
    permissions: [],
  },
];
