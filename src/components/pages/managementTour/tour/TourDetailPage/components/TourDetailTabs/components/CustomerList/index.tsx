import ScrollableTabs from 'src/components/material/ScrollableTabs';
import { DataContextProvider } from 'src/context/dataContext/provider';

import CustomerTable from './components/CustomerTable';

const CustomerList = () => {
  return (
    <DataContextProvider key='customer-data'>
      <ScrollableTabs
        tabs={[
          {
            component: <CustomerTable />,
            label: 'Khách Hỏi Tour',
          },
          {
            component: <CustomerTable />,
            label: 'Khách Đặt Chỗ',
          },
          {
            component: <CustomerTable />,
            label: 'Khách đăng kí đi tour ',
          },
        ]}
      />
    </DataContextProvider>
  );
};

export default CustomerList;
