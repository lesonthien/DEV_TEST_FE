import { useEffect } from 'react';
import { useAPIFilterContext } from 'src/context/filterContext/provider';
import TableData from './components/TableData';

type Props = {};

const ListCompanyPage = (props: Props) => {
  const isFetching = false;
  const { onUpdateLoading } = useAPIFilterContext();

  useEffect(() => {
    onUpdateLoading(isFetching);
  }, [isFetching, onUpdateLoading]);

  return <TableData {...props} />;
};

export default ListCompanyPage;
