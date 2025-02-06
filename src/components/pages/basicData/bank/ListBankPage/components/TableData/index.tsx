import Table from 'src/components/material/Table';
import { useData } from 'src/context/dataContext/hooksContext';
import useColumns from './columns';
import { Button, Paper } from '@mui/material';
import Box from '@mui/material/Box';
import { PADDING} from 'src/constants/grid';
import Link from 'next/link';
import { Routes } from 'src/constants/route';
import CheckinPermission from 'src/components/CheckinPermission';
import { ActionEnum } from 'src/types/user';

const TableData = () => {
  const { columns } = useColumns();
  const { rows: data } = useData();
  const hasUpdatePermission = ActionEnum.UPDATE;
  const hasDeletePermission = ActionEnum.DELETE;
  const results =  hasUpdatePermission|| hasDeletePermission ? true: false;
  return (
    <Table
      columns={columns}
      data={data}
      initialState={{ columnVisibility: { factNo: false , Actions : results} }}      
      muiTableProps={{
        sx: {
          "& .MuiTableCell-root": { border: "1px solid #ccc" }, // Thêm border cho toàn bộ bảng
        },
      }}
      renderTopToolbarCustomActions={() => ( // Thêm button vào header
        <Box p={PADDING} >
        <CheckinPermission actions={[ActionEnum.CREATE]}>
         
          <Link href={Routes.BASIC_DATA_BANK_CREATE}>
            <Button variant="contained" color="primary">Create Bank</Button>
          </Link>
        </CheckinPermission>
        </Box>
      )}
    />
  );
};

export default TableData;