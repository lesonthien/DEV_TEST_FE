export type FilterFormRequest = {
  startDate: Date;
  endDate: Date;
  status: {
    label: string;
    value: string;
  };
};
