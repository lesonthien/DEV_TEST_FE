import { useEffect } from 'react';
import { useAPIFilterContext } from 'src/context/filterContext/provider';
import TableData from './components/TableData';
import { useAPIDataContext } from 'src/context/dataContext/provider';
import { usePage, useLimit } from 'src/context/filterContext/hooksContext';
import useListCompany from 'src/services/systemSettings/company/getListCompany';

type Props = {};

const ListCompanyPage = (props: Props) => {
  const { onUpdateLoading } = useAPIFilterContext();
  const { onUpdateData } = useAPIDataContext();
  const page = usePage();
  const limit = useLimit();
  const { data, isFetching, total } = useListCompany({ limit: limit, page: page });

  console.log(data);

  useEffect(() => {
    if (data) {
      onUpdateData({ rows: data, total });
    }
    onUpdateLoading(isFetching);
  }, [data, isFetching, onUpdateData, onUpdateLoading, total]);

  return <TableData {...props} />;
};

export default ListCompanyPage;
