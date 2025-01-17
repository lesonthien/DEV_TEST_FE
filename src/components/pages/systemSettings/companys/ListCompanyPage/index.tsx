import { useEffect } from 'react';
import TableData from './components/TableData';
import { useAPIDataContext } from 'src/context/dataContext/provider';
import { usePage, useLimit } from 'src/context/filterContext/hooksContext';
import useListCompany from 'src/services/systemSettings/company/getListCompany';

type Props = {};

const ListCompanyPage = (props: Props) => {
  const { onUpdateData, onUpdateLoading } = useAPIDataContext();
  const page = usePage();
  const limit = useLimit();
  const { data, isFetching, total } = useListCompany({ limit: limit, page: page });

  useEffect(() => {
    if (data) {
      onUpdateData({ rows: data, total });
    }
    onUpdateLoading(isFetching);
  }, [data, isFetching, onUpdateData, onUpdateLoading, total]);

  return <TableData {...props} />;
};

export default ListCompanyPage;
