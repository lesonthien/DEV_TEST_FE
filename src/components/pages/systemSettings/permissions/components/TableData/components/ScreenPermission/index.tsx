'use client';

import { Box, TableCell, TableRow, Typography } from '@mui/material';
import SpinnerCenter from 'src/components/material/Spinner/SpinnerCenter';
import useListRole from 'src/services/systemSettings/role/getListRole';
import useListPermissionByScreen from 'src/services/systemSettings/screen/getPermissionByScreen';
import { ScreenRecord } from 'src/types/systemSettings/screen';

import PermissionsCheckbox from '../PermissionsCheckbox';

function ScreenPermission({ screen }: { screen: ScreenRecord }) {
  const { data, isLoading } = useListPermissionByScreen(screen.id);
  const { data: roles, isLoading: isRoleLoading } = useListRole({ limit: 200, page: 1 });

  if (isLoading || isRoleLoading) {
    return <SpinnerCenter />;
  }

  return (
    <TableRow key={screen.id} hover sx={{ py: 2 }}>
      <TableCell>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Box>
            <Typography color='primary'>{screen.objName}</Typography>
          </Box>
        </Box>
      </TableCell>

      {roles.map((role) => (
        <TableCell sx={{ py: 2 }} key={`${screen.id}-${role.id}`}>
          <Box sx={{ display: 'flex', flexDirection: 'column' }}>
            <PermissionsCheckbox
              permissions={data.find((item) => item.roleNo === role.id)?.permissions || []}
              role={role}
              screen={screen}
            />
          </Box>
        </TableCell>
      ))}
    </TableRow>
  );
}

export default ScreenPermission;
