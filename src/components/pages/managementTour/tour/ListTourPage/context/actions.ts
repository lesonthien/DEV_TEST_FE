import { Tour } from 'src/types/managementTour/tour';

export enum ActionsTypes {
  ON_COPY_TOUR = 'ON_COPY_TOUR',
  ON_CUT_TOUR = 'ON_CUT_TOUR',
  ON_CLICK_TOUR_OPEN_DETAL = 'ON_CLICK_TOUR_OPEN_DETAL',
}

export type Actions =
  | {
      type: ActionsTypes.ON_COPY_TOUR;
      payload?: Tour | null;
    }
  | {
      type: ActionsTypes.ON_CUT_TOUR;
      payload?: Tour | null;
    }
  | {
      type: ActionsTypes.ON_CLICK_TOUR_OPEN_DETAL;
      payload?: Tour | null;
    };

export type API = {
  onSetTourCopy(payload?: Tour | null): void;
  onSetTourCut(payload?: Tour | null): void;
  onSetTourClickOpenDetail(payload?: Tour | null): void;
};

export interface State {
  tourCopy?: Tour | null;
  tourCut?: Tour | null;
  tourClickOpenDetail?: Tour | null;
}
