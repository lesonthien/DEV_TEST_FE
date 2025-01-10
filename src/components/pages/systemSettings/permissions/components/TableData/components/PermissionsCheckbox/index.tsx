import { FormControlLabel, Checkbox } from '@mui/material';
import Box from '@mui/material/Box';
import { startCase } from 'lodash';
import { Role } from 'src/types/systemSettings/role';

const PermissionsCheckbox = ({ role, permissions }: { role: Role; permissions: string[] }) => {
  console.log({ role });

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column' }}>
      {permissions.map((permission) => (
        <Box key={`${role}-${permission}`}>
          <FormControlLabel
            control={<Checkbox size='small' sx={{ p: 0.5 }} />}
            label={startCase(permission)}
          />
        </Box>
      ))}
    </Box>
  );
};

export default PermissionsCheckbox;
