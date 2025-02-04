import { Tour } from 'src/types/managementTour/tour';

export enum ActionsTypes {
  ON_COPY_TOUR = 'ON_COPY_TOUR',
}

export type Actions = {
  type: ActionsTypes.ON_COPY_TOUR;
  payload?: Tour | null;
};

export type API = {
  onSetTourCopy(payload?: Tour | null): void;
};

export interface State {
  tourCopy?: Tour | null;
}
