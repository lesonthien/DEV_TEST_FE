import { ActionEnum, ScreenName, UserRole } from '../user';

export type ScreenRecord = {
  id: string;
  objName: string;
  winNo: string;
  anceObj: string;
  objLevel: number;
  pictName: string;
  selePict: string;
  modDate: string;
  callNo: string;
  userName: string;
  email: string;
  imgPath: string;
  useMk: string;
  objNoSeq: string;
  addTime: string;
  usrUpd: string;
  updTime: string;
};

export type PermissionByScreenNo = {
  roleNo: UserRole;
  objNo: ScreenName;
  permissions: ActionEnum[];
};
