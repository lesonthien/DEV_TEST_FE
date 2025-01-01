import { Grid } from '@mui/material';
import Box from '@mui/material/Box';
import { SPACING } from 'src/constants/grid';
import { ProductTable } from 'src/modules/selling';

const SellingPage = () => {
  return (
    <Box>
      <Grid container spacing={SPACING.md}>
        <Grid item md={12}>
          update nua
          <ProductTable />
        </Grid>
      </Grid>
    </Box>
  );
};

export default SellingPage;
