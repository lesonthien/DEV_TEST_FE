import Box from '@mui/material/Box';
import ScrollableTabs from 'src/components/material/ScrollableTabs';
import { PADDING } from 'src/constants/grid';

import CustomerList from './components/CustomerList';
import TourProgram from './components/TourProgram';
import TourSettings from './components/TourSettings';

const TourDetailTabs = () => {
  return (
    <Box>
      <ScrollableTabs
        tabProps={{ p: 0 }}
        tabs={[
          {
            component: (
              <Box p={PADDING}>
                <TourSettings />
              </Box>
            ),
            label: 'Chiết tính',
          },
          {
            component: (
              <Box p={PADDING}>
                <TourProgram />
              </Box>
            ),
            label: 'Chương trình tour',
          },
          { component: <CustomerList />, label: 'Danh sách khách' },
          { component: <TourProgram />, label: 'Điều tour' },
          { component: <TourProgram />, label: 'Log điều tour' },
        ]}
      />
    </Box>
  );
};

export default TourDetailTabs;
