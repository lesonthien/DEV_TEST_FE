import ScrollableTabs from 'src/components/material/ScrollableTabs';
import { DataContextProvider } from 'src/context/dataContext/provider';

import CustomerTable from './components/CustomerTable';

const CustomerTab = () => {
  return (
    <DataContextProvider key='customer-data'>
      <ScrollableTabs
        tabs={[
          {
            component: <CustomerTable />,
            label: 'Khach Hoi Tour',
          },
          {
            component: <CustomerTable />,
            label: 'Khach Dat Cho',
          },
          {
            component: <CustomerTable />,
            label: 'Khach ',
          },
        ]}
      />
    </DataContextProvider>
  );
};

export default CustomerTab;
