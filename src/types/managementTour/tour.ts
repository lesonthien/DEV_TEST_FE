import { DestinationEnum } from './destination';

export type Tour = {
  tourCode: string;
  tourName: string;
  departureDate: string;
  returnDate: string;
  priceSell: string;
  priceTips: string;
  visaFees: string;

  totalTicket: number;
  totalSell: number;
  groupTickets: number;
  singleTicket: number;
  bookingTotal: number;
  askTotal: number;
  totalPrice: string;
  note: string;
};

export type FilterTourRequest = {
  destinationId: string;
  startDate: string;
  endDate: string;
  routeId: string;
  destinationType: DestinationEnum;
};
