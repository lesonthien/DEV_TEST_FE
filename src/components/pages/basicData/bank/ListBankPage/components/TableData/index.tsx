import { Button } from '@mui/material';
import Box from '@mui/material/Box';
import Link from 'next/link';
import CheckinPermission from 'src/components/CheckinPermission';
import Table from 'src/components/material/Table';
import { PADDING } from 'src/constants/grid';
import { Routes } from 'src/constants/route';
import { useData } from 'src/context/dataContext/hooksContext';
import { ActionEnum } from 'src/types/user';

import useColumns from './columns';

const TableData = () => {
  const { columns } = useColumns();
  const { rows: data } = useData();

  return (
    <Table
      columns={columns}
      data={data}
      renderTopToolbarCustomActions={() => (
        <Box p={PADDING}>
          <CheckinPermission actions={[ActionEnum.CREATE]}>
            <Link href={Routes.BASIC_DATA_BANK_CREATE}>
              <Button variant='contained' color='primary'>
                Create Bank
              </Button>
            </Link>
          </CheckinPermission>
        </Box>
      )}
    />
  );
};

export default TableData;
