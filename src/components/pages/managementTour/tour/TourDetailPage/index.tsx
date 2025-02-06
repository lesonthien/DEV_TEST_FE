import { Grid } from '@mui/material';
import Box from '@mui/material/Box';
import { useParams } from 'next/navigation';
import { SPACING } from 'src/constants/grid';
import useDetailTour from 'src/services/managementTour/tour/getDetailTour';

import TourDetailInformation from './components/TourDetailInformation';
import TourDetailTabs from './components/TourDetailTabs';

const TourDetailPage = () => {
  const params = useParams();
  const { data } = useDetailTour({ tourId: params.tourId as string });

  console.log(data);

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
