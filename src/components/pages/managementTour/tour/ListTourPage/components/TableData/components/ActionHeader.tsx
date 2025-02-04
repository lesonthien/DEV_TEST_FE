import { Box, colors, IconButton, Paper, Typography } from '@mui/material';
import { Icon } from 'src/components/icons';
import Button from 'src/components/material/Button';

import { useTourCopyContext } from '../../../context/hooksContext';
import { useAPITourListContext } from '../../../context/provider';

const ActionHeader = () => {
  const tourCopy = useTourCopyContext();
  const { onSetTourCopy } = useAPITourListContext();

  if (!tourCopy) {
    return null;
  }

  return (
    <Box component={Paper} p={1}>
      <Box display='flex' alignItems='center' gap={2}>
        <Typography color={colors.blue[900]} fontWeight={700}>
          Copy Tour:
        </Typography>

        <Box
          sx={{
            backgroundColor: colors.blue[100],
            px: 1,
            borderRadius: 2,
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            py: 0.5,
          }}
        >
          <Typography color={colors.blue[900]} fontWeight={700}>
            {tourCopy?.tourCode}
          </Typography>

          <IconButton size='small' onClick={() => onSetTourCopy(null)}>
            <Icon name='delete' sx={{ color: colors.red[500] }} />
          </IconButton>
        </Box>

        <Button onClick={() => onSetTourCopy(null)}>Past Tour</Button>
      </Box>
    </Box>
  );
};

export default ActionHeader;
