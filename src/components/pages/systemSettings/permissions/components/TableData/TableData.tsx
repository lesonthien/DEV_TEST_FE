'use client';

import { Box, Grid, Paper } from '@mui/material';
import { SPACING } from 'src/constants/grid';

import PermissionByRole from './components/PermissionByRole';
import ScreenList from './components/ScreenList';

export default function UserPermissions() {
  return (
    <Box>
      <Grid container spacing={SPACING.md}>
        <Grid item sm={2}>
          <Box component={Paper}>
            <ScreenList />
          </Box>
        </Grid>

        <Grid item sm={10}>
          <Box component={Paper}>
            <PermissionByRole />
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}
