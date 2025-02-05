import { colors } from '@mui/material';

import { DestinationEnum } from './destination';

export type Tour = {
  tourCode: string;
  tourName: string;
  departureDate: string;
  returnDate: string;
  adultPrice: number;
  priceTips: string;
  visaFees: string;
  tourId: string;
  routeId: string;

  askTotal: number;
  totalPrice: string;
  note: string;
  childPrice: number;
  infantPrice: number;
  toddlerPrice: number;
  totalSold: number;
  totalRevenue: number;
  // Tour Notification
  overBooking: TourNotification;
  remainingAmount: TourNotification;
  expiryDateBooking: TourNotification;
};

export enum TourNotification {
  WARNING = 'warning',
  NORMAL = 'normal',
}

export type FilterTourRequest = {
  destinationId: string;
  startDate: string;
  endDate: string;
  routeId: string;
  destinationType: DestinationEnum;
};

export const TourColorStatus = {
  OVER_BOOKING: colors.amber[100],
  REMAINING_AMOUNT: colors.grey[400],
  EXPIRY_DATE_BOOKING: colors.red[100],
};
