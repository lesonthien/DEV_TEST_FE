import { Avatar, Box, Typography } from '@mui/material';
import { Icon } from 'src/components/icons';
import Spinner from 'src/components/material/Spinner';
import { useCollapsible } from 'src/context/layoutContext/hooksContext';
import { useProfileContext } from 'src/context/profileContext/hooksContext';

function ProfileView() {
  const collapsible = useCollapsible();
  const { profile } = useProfileContext();

  if (!profile) {
    return (
      <Box display='flex' alignItems='center'>
        <Spinner size='24px' />
      </Box>
    );
  }

  return (
    <Box py={3}>
      <Box
        display='flex'
        alignItems='center'
        justifyContent='center'
        gap={!collapsible ? 2 : 0}
        sx={{
          overflow: 'hidden',
        }}
      >
        <Avatar alt='Administrator' sx={{ background: (theme) => theme.palette.secondary.light }}>
          <Icon name='user-interface' />
        </Avatar>

        {!collapsible && <Typography>{profile?.profile.fullname}</Typography>}
      </Box>
    </Box>
  );
}

export default ProfileView;
