import { Box, colors, IconButton, Paper, Typography } from '@mui/material';
import { Icon } from 'src/components/icons';
import Button from 'src/components/material/Button';
import { useFilterObjectContext } from 'src/context/filterContext/hooksContext';
import useCopyAndMoveTour, { TourAction } from 'src/services/managementTour/tour/copyAndMoveTour';
import { FilterTourRequest } from 'src/types/managementTour/tour';

import { useTourCopyContext } from '../../../context/hooksContext';
import { useAPITourListContext } from '../../../context/provider';

const ActionHeader = () => {
  const tourCopy = useTourCopyContext();
  const { onSetTourCopy } = useAPITourListContext();
  const { mutateAsync } = useCopyAndMoveTour();
  const filterTour = useFilterObjectContext<FilterTourRequest>();

  const handlePastTourCopy = () => {
    if (tourCopy) {
      mutateAsync({
        kind: TourAction.COPY,
        routeIdNew: filterTour.routeId,
        routeIdOld: tourCopy.routeId,
        tourId: tourCopy?.tourId,
      }).then(() => {
        onSetTourCopy(null);
      });
    }
  };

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

        <Button onClick={handlePastTourCopy}>Past Tour</Button>
      </Box>
    </Box>
  );
};

export default ActionHeader;
