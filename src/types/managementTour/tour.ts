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
};

export type FilterTourRequest = {
  destinationId: string;
  startDate: string;
  endDate: string;
  routeId: string;
  destinationType: DestinationEnum;
};
