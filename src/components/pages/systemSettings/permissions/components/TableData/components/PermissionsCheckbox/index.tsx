import { FormControlLabel, Checkbox } from '@mui/material';
import Box from '@mui/material/Box';
import { startCase } from 'lodash';
import { useState } from 'react';
import { useProfileContext } from 'src/context/profileContext/hooksContext';
import { useDebouncedCallback } from 'src/hooks/useDebounceCallback';
import useUpdatePerimissionByScreen from 'src/services/systemSettings/screen/updatePerimissionByScreen';
import { Role } from 'src/types/systemSettings/role';
import { ScreenRecord } from 'src/types/systemSettings/screen';
import { ActionEnum, ActionForModules, UserRole } from 'src/types/user';

const PermissionsCheckbox = ({
  role,
  permissions,
  screen,
}: {
  role: Role;
  permissions: ActionEnum[];
  screen: ScreenRecord;
}) => {
  const [selected, setSelected] = useState<ActionEnum[]>(permissions);
  const { mutateAsync } = useUpdatePerimissionByScreen();
  const { profile } = useProfileContext();

  const debounceUpdate = useDebouncedCallback((value) => {
    mutateAsync({
      objNo: screen.id,
      id: role.id,
      permissions: value,
    });
  }, 2000);

  const handleChecked = (checked: boolean, permission: ActionEnum) => {
    if (checked && permission === ActionEnum.ALL) {
      setSelected(ActionForModules.ALL);
      debounceUpdate(ActionForModules.ALL);
      return;
    }

    if (!checked && permission === ActionEnum.ALL) {
      setSelected([]);
      debounceUpdate([]);
      return;
    }

    if (checked) {
      setSelected([...selected, permission]);
      debounceUpdate([...selected, permission]);
    } else {
      setSelected(selected.filter((item) => item !== permission));
      debounceUpdate(selected.filter((item) => item !== permission));
    }
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column' }}>
      {ActionForModules.ALL.map((permission) => (
        <Box key={`${role}-${permission}`}>
          <FormControlLabel
            control={
              <Checkbox
                size='small'
                disabled={
                  role.id === UserRole.ADMIN && profile?.permission.role !== UserRole.SUPER_ADMIN
                }
                sx={{ p: 0.5 }}
                checked={selected.includes(permission)}
                onChange={(_e, checked) => handleChecked(checked, permission)}
              />
            }
            label={startCase(permission)}
          />
        </Box>
      ))}
    </Box>
  );
};

export default PermissionsCheckbox;
