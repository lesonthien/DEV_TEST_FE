import { colors } from '@mui/material';

import { DestinationEnum } from './destination';

export type Tour = {
  tourCode: string;
  tourName: string;
  departureDate: string;
  departureCode: string;
  returnDate: string;
  returnCode: string;
  adultPrice: number;
  priceTips: string;
  visaFees: string;
  tourId: string;
  routeId: string;
  routeCode: string;
  expiryDate?: string;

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
  tourStatus: TourStatus;
  foreignFee: number;
  singleRoomFee: number;
  visaFee: number;
  tipFee: number;
  bookingTickets: number;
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

export enum TourStatus {
  NEW_CREATED = 0,
  SELL_TOUR = 1,
  UNSELL_TOUR = 2,
  BLOCK = 3,
}

export const tourStatusOptions = [
  { label: 'Tour mới tạo', value: TourStatus.NEW_CREATED },
  { label: 'Tour bán', value: TourStatus.SELL_TOUR },
  { label: 'Ngưng bán', value: TourStatus.UNSELL_TOUR },
  { label: 'Khóa tour', value: TourStatus.BLOCK },
];

export enum TourTransport {
  CAR = 0,
  AIRPLANE = 1,
  TRAIN = 2,
}

export const tourTransportOptions = [
  { label: 'Xe', value: TourTransport.CAR },
  { label: 'Máy bay', value: TourTransport.AIRPLANE },
  { label: 'Tàu hỏa', value: TourTransport.TRAIN },
];
