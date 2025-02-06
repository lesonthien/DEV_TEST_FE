import { useEffect } from 'react';
import { useAPIFilterContext } from 'src/context/filterContext/provider';
import TableData from './components/TableData';
import { useAPIDataContext } from 'src/context/dataContext/provider';
import { usePage, useLimit, useSort } from 'src/context/filterContext/hooksContext';
import useListBank from 'src/services/basicData/bank/getListBank';
import Box from '@mui/material/Box';
import { PADDING, SPACING } from 'src/constants/grid';

type Props = {};

const ListBankPage = (props: Props) => {
  const { onUpdateData, onUpdateLoading } = useAPIDataContext();
  const page = usePage();
  const limit = useLimit();
  const sort = useSort();

  const { data, isFetching, total } = useListBank({
    limit: limit,
    page: page,
    keySort: sort?.field,
    typeSort: sort?.by,
  });
  useEffect(() => {
    if (data) {
      onUpdateData({ rows: data, total });
    }
    onUpdateLoading(isFetching);
  }, [data, isFetching, onUpdateData, onUpdateLoading, total]);

  return (
    <Box display='grid' gap={SPACING.md}>

      <TableData />
    </Box>
  );
};

export default ListBankPage;
