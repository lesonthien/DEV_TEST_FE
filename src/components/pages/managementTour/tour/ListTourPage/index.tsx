import Box from '@mui/material/Box';
import TableData from './components/TableData';
import DestinationFilter from './components/Destination';
import { DataContextProvider } from 'src/context/dataContext/provider';
import { FilterContextProvider } from 'src/context/filterContext/provider';
import { SPACING } from 'src/constants/grid';
import FilterTour from './components/FilterTour';
import CustomerTable from './components/CustomerTable';

const ListTourPage = () => {
  return (
    <Box>
      <FilterTour />

      <Box display='flex' gap={SPACING.md} mt={SPACING.md}>
        <Box width='450px'>
          <FilterContextProvider key='filter-destination-context'>
            <DataContextProvider key='destination-context-data'>
              <DestinationFilter />
            </DataContextProvider>
          </FilterContextProvider>
        </Box>

        <Box>
          <TableData />

          <Box mt={1}>
            <CustomerTable />
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default ListTourPage;
