import { Grid } from '@mui/material';
import Box from '@mui/material/Box';
import { SPACING } from 'src/constants/grid';

import TourDetailInformation from './components/TourDetailInformation';
import TourDetailTabs from './components/TourDetailTabs';

const TourDetailPage = () => {
  return (
    <Box>
      <Grid container spacing={SPACING}>
        <Grid item md={3}>
          <TourDetailInformation />
        </Grid>
        <Grid item md={9}>
          <TourDetailTabs />
        </Grid>
      </Grid>
    </Box>
  );
};

export default TourDetailPage;
