import { Box, Grid } from '@mui/material';
import { SPACING } from 'src/constants/grid';

import OrderTime from './components/BookTime';
import Revenue from './components/Revenue';
import Statistics from './components/Statistics';
import UserBooking from './components/UserBooking';
import Booking from './components/Booking';

export default function Dashboard() {
  return (
    <Box>
      <Grid container spacing={SPACING}>
        <Grid item sm={12}>
          <Statistics />
        </Grid>

        <Grid item sm={8}>
          <Revenue />
        </Grid>
        <Grid item sm={4}>
          <OrderTime />
        </Grid>
        <Grid item sm={3}>
          <UserBooking />
        </Grid>

        <Grid item sm={9}>
          <Booking />
        </Grid>
      </Grid>
    </Box>
  );
}
