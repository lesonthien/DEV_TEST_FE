import { Box } from '@mui/material';
import * as React from 'react';

import { Props } from './types';
import Spinner from '.';

const SpinnerCenter = (props: Props) => {
  return (
    <Box display='flex' justifyContent='center' p={4}>
      <Spinner {...props} />
    </Box>
  );
};

export default SpinnerCenter;
