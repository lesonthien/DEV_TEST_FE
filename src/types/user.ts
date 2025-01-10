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

export enum ModulesName {
  USER = 'user',
  ROLE = 'role',
  PERMISSION = 'permission',
  DASHBOARD = 'dashboard',

  // SYSTEM_SETTING_MODULE
  SYSTEM_SETTINGS = 'system_settings',
  SYSTEM_SETTINGS_PERMISSIONS = 'system_settings.permissions',
  SYSTEM_SETTINGS_LIST_COMPANYS = 'system_settings.companys',
  SYSTEM_SETTINGS_SCREENS = 'system_settings.screens',
  SYSTEM_SETTINGS_LOGS = 'system_settings.logs',
  SYSTEM_SETTINGS_ROLES = 'system_settings.roles',
  SYSTEM_SETTINGS_ROLE_USERS = 'system_settings.role_users',
  SYSTEM_SETTINGS_USERS = 'system_settings.users',

  // BASIC_DATA_MODULE
  BASIC_DATA = 'basic_data',
}

export enum ActionEnum {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  PRINT = 'print',
  EXPORT = 'export',
  READ = 'read',
  IMPORT = 'import',
}

export const ActionForModules = {
  ALL: [
    ActionEnum.CREATE,
    ActionEnum.UPDATE,
    ActionEnum.DELETE,
    ActionEnum.PRINT,
    ActionEnum.EXPORT,
    ActionEnum.READ,
    ActionEnum.IMPORT,
  ],
  CREATE: [ActionEnum.CREATE],
  CREATE_UPDATE: [ActionEnum.CREATE, ActionEnum.UPDATE],
  CREATE_UPDATE_DELETE: [ActionEnum.CREATE, ActionEnum.UPDATE, ActionEnum.DELETE],
};

export const permissions: Permission[] = [
  {
    role: UserRole.SUPER_ADMIN,
    //ALL permissions
    permissions: [],
  },
];
