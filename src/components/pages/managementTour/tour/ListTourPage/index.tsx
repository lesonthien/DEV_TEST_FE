import Box from '@mui/material/Box';
import TableData from './components/TableData';
import Destination from './components/Destination';
import { DataContextProvider } from 'src/context/dataContext/provider';
import { FilterContextProvider } from 'src/context/filterContext/provider';
import { SPACING } from 'src/constants/grid';
import FilterTour from './components/FilterTour';

const ListTourPage = () => {
  return (
    <Box display='flex' gap={SPACING.md}>
      <Box width='400px'>
        <FilterContextProvider key='filter-destination-context'>
          <DataContextProvider key='destination-context-data'>
            <Destination />
          </DataContextProvider>
        </FilterContextProvider>
      </Box>

      <Box>
        <FilterTour />

        <Box mt={SPACING.md}>
          <TableData />
        </Box>
      </Box>
    </Box>
  );
};

export default ListTourPage;
