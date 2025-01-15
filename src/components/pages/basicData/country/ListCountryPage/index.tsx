import { useEffect } from 'react';
import { useAPIFilterContext } from 'src/context/filterContext/provider';
import TableData from './components/TableData';
import { useAPIDataContext } from 'src/context/dataContext/provider';
import { usePage, useLimit, useSort } from 'src/context/filterContext/hooksContext';
import useListCountry from 'src/services/basicData/country/getListCountry';
import { Box, Button, Paper } from '@mui/material';
import { PADDING, SPACING } from 'src/constants/grid';
import { ActionEnum } from 'src/types/user';
import CheckinPermission from 'src/components/CheckinPermission';
import Link from 'next/link';
import { Routes } from 'src/constants/route';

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

  return (
    <Box display='grid' gap={SPACING.md}>
      <Box p={PADDING} component={Paper}>
        <CheckinPermission actions={[ActionEnum.CREATE]}>
          <Link href={Routes.BASIC_DATA_COUNTRY_CREATE}>
            <Button>Create Country</Button>
          </Link>
        </CheckinPermission>
      </Box>

      <TableData />
    </Box>
  );
};

export default ListCountryPage;
