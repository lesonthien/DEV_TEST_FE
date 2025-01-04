export type UserProfile = {
  username: string;
  userInfo: UserInfo;
  phone: string;
  permission: Permission;
};

export type UserInfo = {
  avatar: string;
  dob: string;
  first_name: string;
  gender: number;
  last_name: string;
  user_id: string;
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
  SYSTEM = 'system',
  PERMISSION_MANAGEMENT = 'system.permission_management',
  COMPANY_LIST = 'system.company_list',
  SCREEN = 'system.screen',
  LOGS = 'system.logs',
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
  USER: [ActionEnum.CREATE, ActionEnum.UPDATE, ActionEnum.DELETE],
  ROLE: [ActionEnum.CREATE, ActionEnum.UPDATE, ActionEnum.DELETE],
  PERMISSION: [ActionEnum.CREATE, ActionEnum.UPDATE, ActionEnum.DELETE],
  DASHBOARD: [ActionEnum.READ, ActionEnum.CREATE, ActionEnum.UPDATE],
  PERMISSION_MANAGEMENT: [ActionEnum.CREATE, ActionEnum.UPDATE, ActionEnum.DELETE],
};

export const permissions: Permission[] = [
  {
    role: UserRole.SUPER_ADMIN,
    //ALL permissions
    permissions: [],
  },
];
