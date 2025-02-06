import { Avatar, Box, Typography } from '@mui/material';
import { Icon } from 'src/components/icons';
import SpinnerCenter from 'src/components/material/Spinner/SpinnerCenter';
import { useCollapsible } from 'src/context/layoutContext/hooksContext';
import { useProfileContext } from 'src/context/profileContext/hooksContext';

function ProfileView() {
  const collapsible = useCollapsible();
  const { profile } = useProfileContext();

  if (!profile) {
    return <SpinnerCenter />;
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
