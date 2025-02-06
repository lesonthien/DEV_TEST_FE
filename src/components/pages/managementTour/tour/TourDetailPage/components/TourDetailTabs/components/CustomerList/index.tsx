import ScrollableTabs from 'src/components/material/ScrollableTabs';
import { DataContextProvider } from 'src/context/dataContext/provider';

import CustomerBookTable from './components/CustomerBookTable';
import CustomerOrderTable from './components/CustomerOrderTable';

const CustomerList = () => {
  return (
    <DataContextProvider key='customer-data'>
      <ScrollableTabs
        tabs={[
          {
            component: <CustomerBookTable />,
            label: 'Khách đặt chỗ',
          },
          {
            component: <CustomerOrderTable />,
            label: 'Khách đăng kí đi tour ',
          },
          {
            component: <CustomerBookTable />,
            label: 'Khách hỏi tour',
          },
        ]}
      />
    </DataContextProvider>
  );
};

export default CustomerList;
