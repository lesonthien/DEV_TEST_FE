import { useEffect } from 'react';
import { useAPIFilterContext } from 'src/context/filterContext/provider';
import TableData from './components/TableData';
import { useAPIDataContext } from 'src/context/dataContext/provider';
import { usePage, useLimit, useSort } from 'src/context/filterContext/hooksContext';
import useListCountry from 'src/services/basicData/country/getListCountry';

type Props = {};

const ListCountryPage = (props: Props) => {
  const { onUpdateLoading } = useAPIFilterContext();
  const { onUpdateData } = useAPIDataContext();
  const page = usePage();
  const limit = useLimit();
  const sort = useSort();

  const { data, isFetching, total } = useListCountry({
    limit: limit,
    page: page,
    keySort: sort?.field,
    typeSort: sort?.by,
  });

  useEffect(() => {
    if (data) {
      onUpdateData({ rows: data, total });
    }
    onUpdateLoading(isFetching);
  }, [data, isFetching, onUpdateData, onUpdateLoading, total]);

  return <TableData {...props} />;
};

export default ListCountryPage;
