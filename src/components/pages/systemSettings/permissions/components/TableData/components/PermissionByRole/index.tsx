'use client';

import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import SpinnerCenter from 'src/components/material/Spinner/SpinnerCenter';
import useListRole from 'src/services/systemSettings/role/getListRole';
import useListScreen from 'src/services/systemSettings/screen/getListScreen';

import { useSelectedScreen } from '../../../../context/hooksContext';
import ScreenPermission from '../ScreenPermission';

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
    return <SpinnerCenter />;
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
          {screens.map((screen) => (
            <ScreenPermission screen={screen} key={screen.id} />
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
