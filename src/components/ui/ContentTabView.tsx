import { Box, Paper, Typography } from '@mui/material';
import { PADDING, SPACING } from 'src/constants/grid';

const ContentTabView = ({
  children,
  headertext,
  color = 'primary.main',
  padding,
}: {
  headertext: string;
  children: React.ReactNode;
  color?: string;
  padding?: number;
}) => {
  return (
    <Box component={Paper}>
      <Box
        padding={PADDING}
        sx={{
          backgroundColor: color,
          borderTopLeftRadius: 8,
          borderTopRightRadius: 8,
        }}
      >
        <Typography textAlign='center' color={'white'}>
          {headertext}
        </Typography>
      </Box>

      <Box padding={padding !== undefined ? padding : PADDING} display='grid' gap={SPACING}>
        {children}
      </Box>
    </Box>
  );
};

export default ContentTabView;
