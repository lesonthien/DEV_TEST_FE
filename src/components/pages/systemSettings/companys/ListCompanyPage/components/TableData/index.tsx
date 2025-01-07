import { useData } from 'src/context/dataContext/hooksContext';
import { useLimit, usePage, useLoading } from 'src/context/filterContext/hooksContext';
import { useAPIFilterContext } from 'src/context/filterContext/provider';
import useColumns from './columns';
import Table from 'src/components/material/Table';

type Props = {
  parentId?: string;
};

const TableData = (props: Props) => {
  const limit = useLimit();
  const page = usePage();
  const loading = useLoading();
  const { onUpdateLimit, onUpdatePage } = useAPIFilterContext();
  const { columns } = useColumns();
  const { rows: data, total } = useData();

  return (
    <Table
      columns={columns}
      rows={data}
      loading={loading}
      onPageChange={(page) => onUpdatePage(page)}
      rowCount={total}
      pageSize={limit}
      page={page - 1}
      rowsPerPageOptions={[5, 10, 20, 50]}
      onPageSizeChange={(pageSize) => {
        onUpdateLimit(pageSize);
      }}
      pagination
      onRowDoubleClick={(row) => {}}
    />
  );
};

export default TableData;
