import { Grid } from '@mui/material';
import Box from '@mui/material/Box';
import { useParams } from 'next/navigation';
import SpinnerCenter from 'src/components/material/Spinner/SpinnerCenter';
import { SPACING } from 'src/constants/grid';
import useDetailTour from 'src/services/managementTour/tour/getDetailTour';

import TourDetailInformation from './components/TourDetailInformation';
import TourDetailTabs from './components/TourDetailTabs';
import { TourDetailContextProvider } from './context/provider';

const TourDetailPage = () => {
  const params = useParams();
  const { data } = useDetailTour({ tourId: params.tourId as string });

  if (!data[0]) {
    return <SpinnerCenter />;
  }

  return (
    <TourDetailContextProvider tourDetail={data[0]}>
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
    </TourDetailContextProvider>
  );
};

export default TourDetailPage;
