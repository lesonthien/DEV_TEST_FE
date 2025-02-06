import { differenceInCalendarDays, format, formatDistance } from 'date-fns';
import { DATE_FORMAT_VIEW } from 'src/constants/constants';

export const formatDate = (
  value: string | null | undefined | Date,
  formatString: string = DATE_FORMAT_VIEW,
) => {
  if (!value) return '';

  try {
    const date = new Date(value);

    return format(date, formatString);
  } catch (error) {
    console.log(error);
    return 'Invalid Datetime';
  }
};

export const formatDateDistance = (date?: string) => {
  if (!date) return '';

  return formatDistance(new Date(date), new Date(), { addSuffix: true });
};

export const daysBetween = (dateString: string) => {
  const date = new Date(dateString);
  const today = new Date();
  const diffInDays = differenceInCalendarDays(today, date);
  return diffInDays;
};
