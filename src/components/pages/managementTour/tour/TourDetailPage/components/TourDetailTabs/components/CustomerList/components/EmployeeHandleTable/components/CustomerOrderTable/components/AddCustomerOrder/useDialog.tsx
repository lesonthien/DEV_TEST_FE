import { AppBar, DialogContent, IconButton, Toolbar, Typography } from '@mui/material';
import Slide from '@mui/material/Slide';
import { TransitionProps } from 'notistack';
import React, { useCallback, useMemo, useState } from 'react';
import { Icon } from 'src/components/icons';
import Button from 'src/components/material/Button';
import Dialog from 'src/components/material/Dialog';

import AddCustomerOrder from '.';

const Transition = React.forwardRef(function Transition(
  props: TransitionProps & {
    children: React.ReactElement<unknown>;
  },
  ref: React.Ref<unknown>,
) {
  return <Slide direction='up' ref={ref} {...props} />;
});

const ModalContent = ({ isOpen, onClosed }: { isOpen: boolean; onClosed(): void }) => {
  return (
    <Dialog fullScreen open={isOpen} onClose={onClosed} TransitionComponent={Transition}>
      <AppBar sx={{ position: 'relative' }}>
        <Toolbar>
          <IconButton edge='start' sx={{ color: 'white' }} onClick={onClosed} aria-label='close'>
            <Icon name='close' />
          </IconButton>
          <Typography color='white' sx={{ ml: 2, flex: 1 }} variant='h6' component='div'>
            Thêm khách hàng
          </Typography>
          <Button variant='outlined' onClick={onClosed}>
            Save
          </Button>
        </Toolbar>
      </AppBar>
      <DialogContent>
        <AddCustomerOrder />
      </DialogContent>
    </Dialog>
  );
};
export const useModal = () => {
  const [isOpen, setIsOpen] = useState(false);

  const open = useCallback(() => {
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
  }, []);

  const Dialog = useMemo(() => {
    return () => <ModalContent onClosed={close} isOpen={isOpen} />;
  }, [close, isOpen]);

  return useMemo(
    () => ({
      isOpen,
      Dialog,
      open,
      close,
    }),
    [isOpen, Dialog, open, close],
  );
};
