'use client';

import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import Spinner from 'src/components/material/Spinner';
import useListRole from 'src/services/systemSettings/role/getListRole';
import useListScreen from 'src/services/systemSettings/screen/getListScreen';
import { ActionForModules } from 'src/types/user';
import { useSelectedScreen } from '../../../../context/hooksContext';
import PermissionsCheckbox from '../PermissionsCheckbox';

function PermissionByRole() {
  const screen = useSelectedScreen();
  const {
    data: screens,
    isLoading: isLoadingScreen,
    isFetching,
  } = useListScreen({
    limit: 20,
    page: 1,
    anceObj: screen?.id,
  });
  const { data: roles } = useListRole({ limit: 200, page: 1 });

  if (isLoadingScreen || isFetching) {
    return (
      <Box display='flex' justifyContent='center' p={4}>
        <Spinner />
      </Box>
    );
  }

  return (
    <TableContainer>
      <Table size='small'>
        <TableHead>
          <TableRow sx={{ backgroundColor: 'primary.main' }}>
            <TableCell sx={{ color: 'common.white', width: 300 }}>Screens</TableCell>
            {roles.map((role) => (
              <TableCell key={role.id} align='left' sx={{ color: 'common.white' }}>
                {role.roleName}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>

        <TableBody>
          {screens.map((user) => (
            <TableRow key={user.id} hover sx={{ py: 2 }}>
              <TableCell>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Box>
                    <Typography color='primary'>{user.objName}</Typography>
                  </Box>
                </Box>
              </TableCell>
              {roles.map((role) => (
                <TableCell sx={{ py: 2 }} key={`${user.id}-${module}`}>
                  <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                    <PermissionsCheckbox permissions={ActionForModules.ALL} role={role} />
                  </Box>
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default function PermissionByRoleContainer() {
  const screen = useSelectedScreen();

  if (screen) return <PermissionByRole />;
}
