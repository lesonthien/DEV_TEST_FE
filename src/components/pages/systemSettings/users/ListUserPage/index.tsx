import { useEffect } from 'react';
import { useAPIFilterContext } from 'src/context/filterContext/provider';
import TableData from './components/TableData';
import { useAPIDataContext } from 'src/context/dataContext/provider';
import { useLimit, usePage, useSort } from 'src/context/filterContext/hooksContext';
import useListUser from 'src/services/systemSettings/user/getListUser';
import Box from '@mui/material/Box';
import { PADDING, SPACING } from 'src/constants/grid';
import Paper from '@mui/material/Paper';
import { Button } from '@mui/material';
import Link from 'next/link';
import { Routes } from 'src/constants/route';
import CheckinPermission from 'src/components/CheckinPermission';
import { ActionEnum } from 'src/types/user';

const ListUserPage = () => {
  const { onUpdateLoading } = useAPIFilterContext();
  const { onUpdateData } = useAPIDataContext();
  const page = usePage();
  const limit = useLimit();
  const sort = useSort();

  const { data, isFetching, total } = useListUser({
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
    <Box display='grid' gap={SPACING}>
      <Box p={PADDING} component={Paper}>
        <CheckinPermission actions={[ActionEnum.CREATE]}>
          <Link href={Routes.SYSTEM_SETTINGS_CREATE_USER}>
            <Button>Create User</Button>
          </Link>
        </CheckinPermission>
      </Box>

      <TableData />
    </Box>
  );
};

export default ListUserPage;
