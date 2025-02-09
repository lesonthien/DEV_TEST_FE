import { useState } from 'react';
import { Controller } from 'react-hook-form';
import AutoComplete, { Props } from 'src/components/material/AutoComplete';
import SpinnerCenter from 'src/components/material/Spinner/SpinnerCenter';
import useListCountry from 'src/services/basicData/country/getCountryDetail';
import { Country } from 'src/types/basicData/country';
import { Role } from 'src/types/systemSettings/role';

const AutoCompleteCountry = (props: Omit<Props<Country>, 'options'> & { factNo?: string }) => {
  const [open, setOpen] = useState(false);
  const { data, isFetching } = useListCountry({ limit: 100000, page: 1 });

  if (isFetching) {
    return <SpinnerCenter />;
  }

  return (
    <AutoComplete
      {...props}
      label='Country'
      options={data}
      loading={isFetching}
      getItemLabel={(item) => item.vietNamName}
      getItemValue={(item) => item}
      onOpen={() => setOpen(true)}
      open={open}
      onClose={() => setOpen(false)}
    />
  );
};

export default AutoCompleteCountry;

export type AutoCompleteCountryFieldProps = Omit<Props<Role>, 'options'> & {
  name: string;
  factNo?: string;
};

export const AutoCompleteCountryField = (props: AutoCompleteCountryFieldProps) => {
  return (
    <Controller
      name={props.name}
      render={({ field: { value, onChange } }) => {
        return (
          <AutoCompleteCountry
            value={value}
            onChange={(_e, value) => {
              onChange(value);
            }}
            factNo={props.factNo}
          />
        );
      }}
    />
  );
};
