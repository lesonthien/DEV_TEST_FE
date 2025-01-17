import Box from '@mui/material/Box';
import TableData from './components/TableData';
import { DataContextProvider } from 'src/context/dataContext/provider';
import { SPACING } from 'src/constants/grid';
import FilterTour from './components/FilterTour';
import CustomerTab from './components/CustomerTab';
import DestinationTab from './components/Destination/DestinationTab';
import { useFilterObjectContext } from 'src/context/filterContext/hooksContext';
import { FilterTourRequest } from 'src/types/managementTour/tour';
import { Typography } from '@mui/material';

const ListTourPage = () => {
  const filter = useFilterObjectContext<FilterTourRequest>();
  return (
    <Box>
      <FilterTour />

      <Box display='flex' gap={SPACING.md} mt={SPACING.md}>
        <Box width='400px'>
          <DataContextProvider key='destination-context-data'>
            <DestinationTab />
          </DataContextProvider>
        </Box>

        <Box width={1}>
          {filter.destinationId ? (
            <>
              <TableData />

              <Box mt={1}>
                <CustomerTab />
              </Box>
            </>
          ) : (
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
          )}
        </Box>
      </Box>
    </Box>
  );
};

export default ListTourPage;
