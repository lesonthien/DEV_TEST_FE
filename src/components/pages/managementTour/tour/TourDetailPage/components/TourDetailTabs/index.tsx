import Box from '@mui/material/Box';
import ScrollableTabs from 'src/components/material/ScrollableTabs';

import TourProgram from './components/TourProgram';

const TourDetailTabs = () => {
  return (
    <Box>
      <ScrollableTabs
        tabs={[
          { component: <TourProgram />, label: 'Chương trình tour' },
          { component: <TourProgram />, label: 'Chiết tính' },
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
