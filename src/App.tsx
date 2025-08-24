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
  // The correct number for each input
  const correctNumbers = [
    '123', '456', '789', '101', '202', '303', '404', '505',
    '606', '707', '808', '909', '111', '222', '333', '444'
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
        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
          <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 2, width: '100%', maxWidth: 500 }}>
            {values.map((value, idx) => {
              const isCorrect = value === correctNumbers[idx];
              return (
                <Box key={idx} sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Box sx={{ minWidth: 100 }}>
                    <input
                      type="text"
                      value={value}
                      onChange={handleChange(idx)}
                      style={{
                        fontSize: 18,
                        padding: '8px',
                        width: '80px',
                        borderRadius: 4,
                        border: `2px solid ${value.length === 0 ? '#ccc' : isCorrect ? 'green' : 'red'}`,
                        background: isCorrect ? '#e8f5e9' : value.length === 0 ? '#fff' : '#ffebee',
                        textAlign: 'center'
                      }}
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
              );
            })}
          </Box>
        </Box>
      </Box>
    </Container>
  )
}

export default App
