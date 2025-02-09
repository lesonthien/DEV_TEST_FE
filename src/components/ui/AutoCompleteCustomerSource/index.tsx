import { useState } from 'react';
import { Controller } from 'react-hook-form';
import AutoComplete, { Props } from 'src/components/material/AutoComplete';
import SpinnerCenter from 'src/components/material/Spinner/SpinnerCenter';
import useListCustomerSource from 'src/services/basicData/customerSource/getListCustomerSource';
import { CustomerSource } from 'src/types/customer';
import { Role } from 'src/types/systemSettings/role';

const AutoCompleteCustomerSource = (props: Omit<Props<CustomerSource>, 'options'>) => {
  const [open, setOpen] = useState(false);
  const { data, isFetching } = useListCustomerSource({ limit: 100, page: 1 });

  if (isFetching) {
    return <SpinnerCenter />;
  }

  return (
    <AutoComplete
      {...props}
      label='Nguồn khách hàng'
      options={data}
      loading={isFetching}
      getItemLabel={(item) => item.name}
      getItemValue={(item) => item}
      onOpen={() => setOpen(true)}
      open={open}
      onClose={() => setOpen(false)}
    />
  );
};

export default AutoCompleteCustomerSource;

export type AutoCompleteCustomerSourceFieldProps = Omit<Props<Role>, 'options'> & {
  name: string;
  factNo?: string;
};

export const AutoCompleteCustomerSourceField = (props: AutoCompleteCustomerSourceFieldProps) => {
  return (
    <Controller
      name={props.name}
      render={({ field: { value, onChange } }) => {
        return (
          <AutoCompleteCustomerSource
            value={value}
            onChange={(_e, value) => {
              onChange(value);
            }}
          />
        );
      }}
    />
  );
};
