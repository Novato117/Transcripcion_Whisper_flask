// components/LoadingBar.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import LinearProgress from '@mui/material/LinearProgress';

export default function LoadingBar() {
    return (
        <Box sx={{ width: '100%', marginTop: 2 }}>
            <LinearProgress />
        </Box>
    );
}
