import { Grid } from '@mui/material';
import Box from '@mui/material/Box';
import { SPACING } from 'src/constants/grid';

const SellingPage = () => {
  return (
    <Box>
      <Grid container spacing={SPACING.md}>
        <Grid item md={12}>
          update nua
        </Grid>
      </Grid>
    </Box>
  );
};

export default SellingPage;
