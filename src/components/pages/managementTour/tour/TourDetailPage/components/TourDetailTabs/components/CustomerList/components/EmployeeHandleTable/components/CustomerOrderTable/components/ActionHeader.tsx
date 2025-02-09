import { Box } from '@mui/material';
import CheckinPermission from 'src/components/CheckinPermission';
import Button from 'src/components/material/Button';
import { ActionEnum } from 'src/types/user';

import { useModal } from './AddCustomerOrder/useDialog';

const ActionHeader = () => {
  const { Dialog, open } = useModal();

  return (
    <Box>
      <CheckinPermission actions={[ActionEnum.CREATE]}>
        <Button variant='contained' color='primary' size='small' onClick={open}>
          Thêm khách
        </Button>
      </CheckinPermission>

      <Dialog />
    </Box>
  );
};

export default ActionHeader;
