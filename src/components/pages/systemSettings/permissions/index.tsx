import { Box } from '@mui/material';
import { useEffect } from 'react';
import { SPACING } from 'src/constants/grid';
import { useAPIFilterContext } from 'src/context/filterContext/provider';
import TableData from './components/TableData/TableData';

type Props = {
  parentId?: string;
};

const Table = (props: Props) => {
  return (
    <Box display='grid' gap={SPACING}>
      <TableData />
    </Box>
  );
};

const PermissionsPage = (props: Props) => {
  const isFetching = false;
  const { onUpdateLoading } = useAPIFilterContext();

  useEffect(() => {
    onUpdateLoading(isFetching);
  }, [isFetching, onUpdateLoading]);

  return <Table {...props} />;
};

export default PermissionsPage;
