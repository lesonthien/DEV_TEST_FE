'use client';

import ScreenshotMonitorIcon from '@mui/icons-material/ScreenshotMonitor';
import { Box, Paper, Typography } from '@mui/material';
import Divider from '@mui/material/Divider';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import SpinnerCenter from 'src/components/material/Spinner/SpinnerCenter';
import useListScreen from 'src/services/systemSettings/screen/getListScreen';
import { ScreenRecord } from 'src/types/systemSettings/screen';

import { useSelectedScreen } from '../../../../context/hooksContext';
import { useAPIScreenContext } from '../../../../context/provider';

export default function ScreenList() {
  const screen = useSelectedScreen();
  const { data: screens, isLoading: isLoadingScreen } = useListScreen({ limit: 20, page: 1 });
  const { onSelectedScreen } = useAPIScreenContext();

  const handleListItemClick = (screen: ScreenRecord) => {
    onSelectedScreen(screen);
  };

  if (isLoadingScreen) {
    return <SpinnerCenter />;
  }

  return (
    <Box component={Paper}>
      <List component='nav' aria-label='main mailbox folders'>
        {screens.map((item) => {
          return (
            <ListItemButton
              key={item.id}
              selected={screen?.id === item.id}
              onClick={(event) => handleListItemClick(item)}
            >
              <ListItemIcon>
                <ScreenshotMonitorIcon />
              </ListItemIcon>
              <ListItemText primary={<Typography color='primary'>{item.objName}</Typography>} />
            </ListItemButton>
          );
        })}
      </List>
      <Divider />
    </Box>
  );
}
