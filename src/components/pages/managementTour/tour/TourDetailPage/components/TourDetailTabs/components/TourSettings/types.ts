import { Tour } from 'src/types/managementTour/tour';

export type TourSettingsFormType = {
  tourStatus: Tour;
  transportType: any;
  tourCode: string;
  route: string;
  noted: string;
  startDate: Date;
  returnDate: Date;
  numberDate: number;
  expiryDateSellTour: Date;
  tourPrice: string;
  childrenPrice: string;
  babyPrice: string;
  infantPrice: string;
  foreignSurcharge: string;
  singleRoomSurcharge: string;
  tipPrice: string;
  visaPrice: string;
  totalTicket: number;
  tripCode: string;
  returnTripCode: string;
  isSeatSelectionEnabled: boolean;
  isAgentAllowedToSell: boolean;
  totalAgentTicketsAvailable: number;
  primaryGuide: string;
  secondaryGuide: string;
};
