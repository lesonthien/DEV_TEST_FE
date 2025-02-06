import Table from 'src/components/material/Table';
import { useData } from 'src/context/dataContext/hooksContext';

import useColumns from './columns';

const TableData = () => {
  const { columns } = useColumns();
  const { rows: data } = useData();

  return <Table columns={columns}
          data={data}
         initialState={{ columnVisibility: { manager: false } }}
         muiTableProps={{
          sx: {
            "& .MuiTableCell-root": { border: "1px solid #ccc" }, // Thêm border cho toàn bộ bảng
          },
        }}
        />
    };

export default TableData;
