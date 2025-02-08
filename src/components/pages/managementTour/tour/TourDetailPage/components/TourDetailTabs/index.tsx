import Box from '@mui/material/Box';
import { useMemo } from 'react';
import ScrollableTabs from 'src/components/material/ScrollableTabs';
import { PADDING } from 'src/constants/grid';

import CustomerList from './components/CustomerList';
import TourProgram from './components/TourProgram';
import TourSettings from './components/TourSettings';

const TourDetailTabs = () => {
  const TourSettingsMemo = useMemo(
    () => (
      <Box p={PADDING}>
        <TourSettings />
      </Box>
    ),
    [],
  );

  const TourProgramMemo = useMemo(
    () => (
      <Box p={PADDING}>
        <TourProgram />
      </Box>
    ),
    [],
  );

  const CustomerListMemo = useMemo(() => <CustomerList />, []);

  return (
    <Box>
      <ScrollableTabs
        tabProps={{ p: 0 }}
        tabs={[
          {
            component: TourSettingsMemo,
            label: 'Chiết tính',
          },
          {
            component: TourProgramMemo,
            label: 'Chương trình tour',
          },
          { component: CustomerListMemo, label: 'Danh sách khách' },
          { component: <TourProgram />, label: 'Điều tour' },
          { component: <TourProgram />, label: 'Log điều tour' },
        ]}
      />
    </Box>
  );
};

export default TourDetailTabs;
