import { useState } from 'react';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';

function App() {
  const [count, setCount] = useState(0);

  return (
    <Container maxWidth="sm">
      <Box sx={{ textAlign: 'center', mt: 8 }}>
        <Typography variant="h3" component="h1" gutterBottom>
          React + TypeScript + Material UI
        </Typography>
        <Typography variant="body1" gutterBottom>
          Edit <code>src/App.tsx</code> and save to test HMR
        </Typography>
        <Button variant="contained" color="primary" onClick={() => setCount(count + 1)}>
          Count is {count}
        </Button>
        <Typography variant="caption" display="block" sx={{ mt: 2 }}>
          Powered by Vite
        </Typography>
      </Box>
    </Container>
  )
}

export default App
