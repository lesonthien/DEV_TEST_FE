import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Link from 'next/link';
import { useEffect } from 'react';
import CheckinPermission from 'src/components/CheckinPermission';
import Button from 'src/components/material/Button';
import { PADDING, SPACING } from 'src/constants/grid';
import { Routes } from 'src/constants/route';
import { useAPIDataContext } from 'src/context/dataContext/provider';
import { useLimit, usePage, useSort } from 'src/context/filterContext/hooksContext';
import useListUser from 'src/services/systemSettings/user/getListUser';
import { ActionEnum } from 'src/types/user';

import TableData from './components/TableData';

const ListUserPage = () => {
  const { onUpdateData, onUpdateLoading } = useAPIDataContext();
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
