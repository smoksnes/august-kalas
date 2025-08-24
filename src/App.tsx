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
  // 16 fields, each with a couple of names
  const initialValues = Array(16).fill('');
  const [values, setValues] = useState<string[]>(initialValues);
  // Example names for each field
  const names = [
    ['Alice', 'Bob'], ['Carol', 'Dave'], ['Eve', 'Frank'], ['Grace', 'Heidi'],
    ['Ivan', 'Judy'], ['Mallory', 'Niaj'], ['Olivia', 'Peggy'], ['Rupert', 'Sybil'],
    ['Trent', 'Uma'], ['Victor', 'Wendy'], ['Xander', 'Yara'], ['Zane', 'Amy'],
    ['Ben', 'Cathy'], ['Dan', 'Ella'], ['Finn', 'Gina'], ['Hank', 'Ivy']
  ];
  // Handle digit-only input
  const handleChange = (idx: number) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, '');
    setValues(values => values.map((v, i) => i === idx ? val : v));
  };

  return (
    <Container maxWidth="md">
      <Box sx={{ mt: 6 }}>
        <Typography variant="h4" component="h1" gutterBottom align="center">
          Ange koderna
        </Typography>
        <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 2 }}>
          {values.map((value, idx) => (
            <Box key={idx} sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Box sx={{ minWidth: 100 }}>
                <input
                  type="text"
                  value={value}
                  onChange={handleChange(idx)}
                  style={{ fontSize: 18, padding: '8px', width: '80px', borderRadius: 4, border: '1px solid #ccc' }}
                  inputMode="numeric"
                  pattern="\\d*"
                  maxLength={8}
                  aria-label={`Digits for ${names[idx].join(' & ')}`}
                />
              </Box>
              <Box sx={{ ml: 2 }}>
                <Typography variant="body1">
                  {names[idx][0]} & {names[idx][1]}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Container>
  )
}

export default App
