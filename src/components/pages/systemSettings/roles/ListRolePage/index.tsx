import { useEffect } from 'react';
import { useAPIFilterContext } from 'src/context/filterContext/provider';
import TableData from './components/TableData';
import useListRole from 'src/services/systemSettings/role/getListRole';
import { useAPIDataContext } from 'src/context/dataContext/provider';
import { useLimit, usePage } from 'src/context/filterContext/hooksContext';

const ListRolePage = () => {
  const { onUpdateLoading } = useAPIFilterContext();
  const { onUpdateData } = useAPIDataContext();
  const page = usePage();
  const limit = useLimit();
  const { data, isFetching, total } = useListRole({ limit: limit, page: page });

  useEffect(() => {
    if (data) {
      onUpdateData({ rows: data, total });
    }
    onUpdateLoading(isFetching);
  }, [data, isFetching, onUpdateData, onUpdateLoading, total]);

  return <TableData />;
};

export default ListRolePage;
