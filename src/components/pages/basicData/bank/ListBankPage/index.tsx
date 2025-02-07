import Box from '@mui/material/Box';
import { useEffect } from 'react';
import { SPACING } from 'src/constants/grid';
import { useAPIDataContext } from 'src/context/dataContext/provider';
import { useLimit, usePage, useSort } from 'src/context/filterContext/hooksContext';
import useListBank from 'src/services/basicData/bank/getListBank';

import TableData from './components/TableData';

type Props = {};

const ListBankPage = (props: Props) => {
  const { onUpdateData, onUpdateLoading, onSetFunctionRefreshData } = useAPIDataContext();
  const page = usePage();
  const limit = useLimit();
  const sort = useSort();

  const { data, isFetching, total, refetch } = useListBank({
    limit: limit,
    page: page,
    keySort: sort?.field,
    typeSort: sort?.by,
  });
  useEffect(() => {
    if (data) {
      onUpdateData({ rows: data, total });
      onSetFunctionRefreshData(refetch);
    }
    onUpdateLoading(isFetching);
  }, [data, isFetching, onSetFunctionRefreshData, onUpdateData, onUpdateLoading, refetch, total]);

  return (
    <Box display='grid' gap={SPACING.md}>
      <TableData />
    </Box>
  );
};

export default ListBankPage;
