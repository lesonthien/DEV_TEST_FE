import { Box, colors, IconButton, Typography } from '@mui/material';
import { useSnackbar } from 'notistack';
import { Icon } from 'src/components/icons';
import Button from 'src/components/material/Button';
import { useRefreshData } from 'src/context/dataContext/hooksContext';
import { useFilterObjectContext } from 'src/context/filterContext/hooksContext';
import useCopyAndMoveTour, { TourAction } from 'src/services/managementTour/tour/copyAndMoveTour';
import { FilterTourRequest } from 'src/types/managementTour/tour';

import { useTourCopyContext, useTourCutContext } from '../../../context/hooksContext';
import { useAPITourListContext } from '../../../context/provider';

const ActionHeader = () => {
  const tourCopy = useTourCopyContext();
  const tourCut = useTourCutContext();
  const { onSetTourCopy } = useAPITourListContext();
  const { mutateAsync } = useCopyAndMoveTour();
  const filterTour = useFilterObjectContext<FilterTourRequest>();
  const refreshData = useRefreshData();
  const { enqueueSnackbar } = useSnackbar();

  const handlePastTourCopy = async () => {
    if (tourCopy) {
      const response = await mutateAsync({
        kind: TourAction.COPY,
        routeIdNew: filterTour.routeId,
        routeIdOld: tourCopy.routeId,
        tourId: tourCopy?.tourId,
      });

      if (response.status === 201) {
        onSetTourCopy(null);
        refreshData();
        enqueueSnackbar({ message: 'Your past tour successfully!', variant: 'success' });
        return;
      }

      enqueueSnackbar({ message: 'Your past tour not successfully!', variant: 'error' });
    }
  };

  const handlePastTourCut = async () => {
    if (tourCut) {
      const response = await mutateAsync({
        kind: TourAction.CUT,
        routeIdNew: filterTour.routeId,
        routeIdOld: tourCut.routeId,
        tourId: tourCut?.tourId,
      });

      if (response.status === 201) {
        onSetTourCopy(null);
        refreshData();
        enqueueSnackbar({ message: 'Your past tour successfully!', variant: 'success' });
        return;
      }

      enqueueSnackbar({ message: 'Your past tour not successfully!', variant: 'error' });
    }
  };

  if (!tourCopy && !tourCut) {
    return null;
  }

  return (
    <Box p={1}>
      <Box display='flex' alignItems='center' gap={2}>
        <Typography color={colors.blue[900]} fontWeight={700}>
          {tourCopy ? 'Copy Tour:' : 'Cut Tour:'}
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

        {tourCopy ? (
          <Button onClick={handlePastTourCopy} disabled={!filterTour.routeId}>
            Past Tour
          </Button>
        ) : (
          <Button
            onClick={handlePastTourCut}
            disabled={!filterTour.routeId || filterTour.routeId === tourCut?.routeId}
          >
            Past Tour
          </Button>
        )}
      </Box>
    </Box>
  );
};

export default ActionHeader;
