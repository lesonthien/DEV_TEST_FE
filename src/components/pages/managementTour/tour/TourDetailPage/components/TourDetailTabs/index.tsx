import Box from '@mui/material/Box';
import ScrollableTabs from 'src/components/material/ScrollableTabs';
import { PADDING } from 'src/constants/grid';

import TourProgram from './components/TourProgram';
import TourSettings from './components/TourSettings';

const TourDetailTabs = () => {
  return (
    <Box>
      <ScrollableTabs
        tabProps={{ p: PADDING }}
        tabs={[
          { component: <TourSettings />, label: 'Chiết tính' },
          { component: <TourProgram />, label: 'Chương trình tour' },
          { component: <TourProgram />, label: 'Danh sách khách' },
          { component: <TourProgram />, label: 'Danh sách khách đăng kí' },
          { component: <TourProgram />, label: 'Điều tour' },
          { component: <TourProgram />, label: 'Log điều tour' },
        ]}
      />
    </Box>
  );
};

export default TourDetailTabs;
