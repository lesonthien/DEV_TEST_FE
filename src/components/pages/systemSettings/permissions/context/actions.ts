import { ScreenRecord } from 'src/types/systemSettings/screen';

export enum ActionsTypes {
  ON_SELECTED_SCREEN = 'ON_SELECTED_SCREEN',
}

export type Actions = {
  type: ActionsTypes.ON_SELECTED_SCREEN;
  payload: ScreenRecord;
};

export type API = {
  onSelectedScreen: (data: ScreenRecord) => void;
};

export interface State {
  selectedScreen?: ScreenRecord;
}
