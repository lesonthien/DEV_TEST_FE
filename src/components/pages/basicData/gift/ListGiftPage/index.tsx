import { Paper } from '@mui/material';
import Box from '@mui/material/Box';
import Link from 'next/link';
import { useEffect } from 'react';
import CheckinPermission from 'src/components/CheckinPermission';
import Button from 'src/components/material/Button';
import { PADDING, SPACING } from 'src/constants/grid';
import { Routes } from 'src/constants/route';
import { useAPIDataContext } from 'src/context/dataContext/provider';
import { useLimit, usePage, useSort } from 'src/context/filterContext/hooksContext';
import useListGift from 'src/services/basicData/gift/getListGift';
import { ActionEnum } from 'src/types/user';

import TableData from './components/TableData';

type Props = {};

const ListGiftPage = (props: Props) => {
  const { onUpdateData, onUpdateLoading } = useAPIDataContext();
  const page = usePage();
  const limit = useLimit();
  const sort = useSort();

  const { data, isFetching, total } = useListGift({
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
          <Link href={Routes.BASIC_DATA_GIFT_CREATE}>
            <Button>Create Gift</Button>
          </Link>
        </CheckinPermission>
      </Box>

      <TableData />
    </Box>
  );
};

export default ListGiftPage;
