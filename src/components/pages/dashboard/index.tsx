import { Box, Button } from '@mui/material';
import { useEffect } from 'react';
import { SPACING } from 'src/constants/grid';
import { useAPIFilterContext } from 'src/context/filterContext/provider';
import TableData from './TableData';

type Props = {
  parentId?: string;
};

const TableAgency = (props: Props) => {
  return (
    <Box display='grid' gap={SPACING}>
      <TableData />
    </Box>
  );
};

const TableAgencyContainer = (props: Props) => {
  const isFetching = false;
  const { onUpdateLoading } = useAPIFilterContext();

  useEffect(() => {
    onUpdateLoading(isFetching);
  }, [isFetching, onUpdateLoading]);

  return <TableAgency {...props} />;
};

export default TableAgencyContainer;
