import { DataContextProvider } from 'src/context/dataContext/provider';

import CustomerBookTable from './components/CustomerBookTable';

const CustomerList = () => {
  return (
    <DataContextProvider key='customer-data'>
      <CustomerBookTable />
    </DataContextProvider>
  );
};

export default CustomerList;
