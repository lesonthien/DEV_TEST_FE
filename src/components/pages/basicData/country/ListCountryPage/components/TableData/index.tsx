import Table from 'src/components/material/Table';
import { useData } from 'src/context/dataContext/hooksContext';

import useColumns from './columns';

const TableData = () => {
  const { columns } = useColumns();
  const { rows: data } = useData();

  return (
    <Table
      columns={columns}
      data={data}
      muiTableContainerProps={{ sx: { maxHeight: 'calc(100vh - 300px)' } }}
    />
  );
};

export default TableData;
