import { useEffect } from 'react';
import { useAPIFilterContext } from 'src/context/filterContext/provider';
import TableData from './components/TableData';
import { useAPIDataContext } from 'src/context/dataContext/provider';
import { usePage, useLimit, useSort } from 'src/context/filterContext/hooksContext';
import useListDept from 'src/services/basicData/department/getListDepartment';
import Box from '@mui/material/Box';
import { PADDING, SPACING } from 'src/constants/grid';
import CheckinPermission from 'src/components/CheckinPermission';
import Link from 'next/link';
import { Button, Paper } from '@mui/material';
import { Routes } from 'src/constants/route';
import { ActionEnum } from 'src/types/user';

type Props = {};

const ListDepartmentPage = (props: Props) => {
  const { onUpdateLoading } = useAPIFilterContext();
  const { onUpdateData } = useAPIDataContext();
  const page = usePage();
  const limit = useLimit();
  const sort = useSort();

  const { data, isFetching, total } = useListDept({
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
          <Link href={Routes.BASIC_DATA_DEPARTMENT_CREATE}>
            <Button>Create Dept</Button>
          </Link>
        </CheckinPermission>
      </Box>

      <TableData />
    </Box>
  );
};

export default ListDepartmentPage;
