import { Box } from '@mui/material';
import { SPACING } from 'src/constants/grid';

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
  return <Table {...props} />;
};

export default PermissionsPage;
