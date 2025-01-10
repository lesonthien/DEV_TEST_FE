import { useEffect } from 'react';
import { useAPIFilterContext } from 'src/context/filterContext/provider';
import TableData from './components/TableData';
import useListScreen from 'src/services/systemSettings/screen/getListScreen';
import { useAPIDataContext } from 'src/context/dataContext/provider';
import { useLimit, usePage } from 'src/context/filterContext/hooksContext';
import Box from '@mui/material/Box';
import { PADDING, SPACING } from 'src/constants/grid';
import CheckinPermission from 'src/components/CheckinPermission';
import Link from 'next/link';
import { Button, Paper } from '@mui/material';
import { Routes } from 'src/constants/route';
import { ActionEnum } from 'src/types/user';

const ListScreenPage = () => {
  const { onUpdateLoading } = useAPIFilterContext();
  const { onUpdateData } = useAPIDataContext();
  const page = usePage();
  const limit = useLimit();
  const { data, isFetching, total } = useListScreen({ limit: limit, page: page });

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
          <Link href={Routes.SYSTEM_SETTINGS_SCREEN_CREATE}>
            <Button>Create Screen</Button>
          </Link>
        </CheckinPermission>
      </Box>

      <TableData />
    </Box>
  );
};

export default ListScreenPage;
