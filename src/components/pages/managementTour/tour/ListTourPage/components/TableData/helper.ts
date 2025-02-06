import { Tour, TourColorStatus, TourNotification } from 'src/types/managementTour/tour';

export const getColorRecordTour = (tour: Tour) => {
  if (tour.expiryDateBooking === TourNotification.WARNING) {
    return TourColorStatus.EXPIRY_DATE_BOOKING;
  }

  if (tour.overBooking === TourNotification.WARNING) {
    return TourColorStatus.OVER_BOOKING;
  }

  if (tour.remainingAmount === TourNotification.WARNING) {
    return TourColorStatus.REMAINING_AMOUNT;
  }

  return null;
};
