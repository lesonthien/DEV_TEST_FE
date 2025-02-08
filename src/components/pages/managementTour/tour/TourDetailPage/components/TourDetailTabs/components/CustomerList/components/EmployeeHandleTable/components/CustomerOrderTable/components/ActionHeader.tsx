import { Box, Button, DialogContent } from '@mui/material';
import { useState } from 'react';
import CheckinPermission from 'src/components/CheckinPermission';
import Dialog from 'src/components/material/Dialog';
import { ActionEnum } from 'src/types/user';

import AddCustomerOrder from './AddCustomerOrder';

const ActionHeader = () => {
  const [show, setShow] = useState(false);

  return (
    <Box>
      <CheckinPermission actions={[ActionEnum.CREATE]}>
        <Button variant='contained' color='primary' size='small' onClick={() => setShow(true)}>
          Thêm khách
        </Button>
      </CheckinPermission>

      <Dialog
        open={show}
        onClose={() => setShow(false)}
        fullScreen
        title='Thêm khách hàng'
        sx={{ padding: 0 }}
      >
        <DialogContent>
          <AddCustomerOrder />
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default ActionHeader;
