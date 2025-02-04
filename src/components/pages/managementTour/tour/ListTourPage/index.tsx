import { Typography } from '@mui/material';
import Box from '@mui/material/Box';
import { SPACING } from 'src/constants/grid';
import { DataContextProvider } from 'src/context/dataContext/provider';
import { useFilterObjectContext } from 'src/context/filterContext/hooksContext';
import { FilterTourRequest } from 'src/types/managementTour/tour';

import DestinationTab from './components/Destination/DestinationTab';
import FilterTour from './components/FilterTour';
import TableData from './components/TableData';
import { TourListContextProvider } from './context/provider';

const TableTour = () => {
  const filter = useFilterObjectContext<FilterTourRequest>();
  if (filter?.destinationId) {
    return <TableData />;
  }

  return (
    <Box
      sx={{
        flex: 'flex',
        justifyContent: 'center',
        width: 1,
        textAlign: 'center',
      }}
    >
      <Typography variant='h4'>Please select Destination</Typography>
    </Box>
  );
};

const ListTourPage = () => {
  return (
    <TourListContextProvider>
      <Box>
        <FilterTour />

        <Box display='flex' gap={SPACING.md} mt={SPACING.md}>
          <Box width='400px'>
            <DataContextProvider key='destination-context-data'>
              <DestinationTab />
            </DataContextProvider>
          </Box>

          <Box width={1}>
            <TableTour />
          </Box>
        </Box>
      </Box>
    </TourListContextProvider>
  );
};

export default ListTourPage;
