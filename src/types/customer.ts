import { TicketEnum } from './managementTour/ticket';

export type Customer = {
  fullName: string;
  registrationCode: string;
  customerTourId: string;
  customerNotes: null;
  tourNotes: string;
  seatNumber: string;
  title: string;
  dateOfBirth: string;
  phoneNumber: string;
  agency: string;
  ticketType: TicketEnum;
  passportNumber: string;
  passportIssueDate: string;
  passportExpiryDate: string;
  country: string;
  roomType: string;
  flight: string;
  visa: string;
  roomCode: string;
  departureCode: string;
  returnCode: string;
  email: string;
  address: string;
  gift: string;
};

export type CustomerSource = {
  id: number;
  name: string;
  use: string;
  dateStop: string;
  userUpdate: string;
  timeUpdate: string;
  factNo: string;
};
