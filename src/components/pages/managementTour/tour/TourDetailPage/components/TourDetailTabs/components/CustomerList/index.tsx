import { DataContextProvider } from 'src/context/dataContext/provider';

import EmployeeHandleTable from './components/EmployeeHandleTable';

const CustomerList = () => {
  return (
    <DataContextProvider key='customer-data'>
      <EmployeeHandleTable />
    </DataContextProvider>
  );
};

export default CustomerList;
