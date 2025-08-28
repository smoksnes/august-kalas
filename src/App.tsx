import { useState } from 'react';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import Paper from '@mui/material/Paper';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';

function App() {
  // ...existing code...
  // The correct number for each input
  const correctNumbers = [
    '123', '456', '789', '101', '202', '303', '404', '505',
    '606', '707', '808', '909', '111', '222', '333', '444'
  ];
  // Placeholder image URL
  const imageUrl = "https://mui.com/static/images/cards/contemplative-reptile.jpg";
  // 16 fields, each with a couple of names
  const initialValues = Array(16).fill('');
  const [values, setValues] = useState<string[]>(initialValues);
  // State to track if all codes are correct
  const allCorrect = values.every((v, i) => v === correctNumbers[i]);
  // Team names
  const teams = ['Lowe | Henry | Albin', 'Maja | Siri | Selma', 'August | Illidan', 'Viktoria | Ester | Astrid'];
  // Handle digit-only input
  const handleChange = (idx: number) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, '');
    setValues(values => values.map((v, i) => i === idx ? val : v));
  };

  return (
    allCorrect ? (
      <Container maxWidth="md" sx={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Box sx={{ width: '100%', textAlign: 'center' }}>
          <img src={imageUrl} alt="Congratulations" style={{ maxWidth: '100%', borderRadius: 16 }} />
          <Typography variant="h4" sx={{ mt: 2, fontWeight: 'bold', color: 'green' }}>Ni har löst mysteriet! Snyggt jobbat! Ta er till skatten!</Typography>
        </Box>
      </Container>
    ) : (
      <Container maxWidth="lg">
        <Box sx={{ mt: 6 }}>
          <Typography variant="h2" component="h1" gutterBottom align="center" sx={{ fontWeight: 'bold', color: 'white', textAlign: 'center' }}>
            Ange koderna
          </Typography>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr',
                sm: '1fr 1fr',
                md: '1fr 1fr 1fr 1fr'
              },
              gap: 4,
              justifyContent: 'center',
              alignItems: 'stretch'
            }}
          >
            {teams.map((team, teamIdx) => (
              <Paper key={team} elevation={3} sx={{
                p: 2,
                borderRadius: 2,
                width: 250,
                background: 'linear-gradient(135deg, #a5d6a7 0%, #e8f5e9 60%, #ffffff 100%)',
                boxShadow: '0 4px 20px 0 rgba(0,0,0,0.08)',
                mx: 'auto'
              }}>
                <Typography variant="h6" align="center" sx={{ mb: 2, fontWeight: 'bold', color: 'black' }}>{team}</Typography>
                {values.slice(teamIdx * 4, teamIdx * 4 + 4).map((value, idx) => {
                  const globalIdx = teamIdx * 4 + idx;
                  const isCorrect = value === correctNumbers[globalIdx];
                  return (
                    <Box key={globalIdx} sx={{ display: 'flex', alignItems: 'center', mb: 2, justifyContent: 'center' }}>
                      <Box sx={{ mr: 2, minWidth: 24, textAlign: 'right' }}>
                        <Typography variant="body1" sx={{ fontWeight: 'bold', color: 'black' }}>{idx + 1}</Typography>
                      </Box>
                      <Box sx={{ minWidth: 100 }}>
                        <input
                          type="text"
                          value={value}
                          onChange={handleChange(globalIdx)}
                          style={{
                            fontSize: 18,
                            padding: '8px',
                            width: '80px',
                            borderRadius: 4,
                            border: `2px solid ${value.length === 0 ? '#ccc' : isCorrect ? 'green' : 'red'}`,
                            background: isCorrect ? '#e8f5e9' : value.length === 0 ? '#fff' : '#ffebee',
                            textAlign: 'center',
                            color: 'black'
                          }}
                          inputMode="numeric"
                          pattern="\\d*"
                          maxLength={8}
                          aria-label={`Digits for ${team}`}
                        />
                      </Box>
                      <Box sx={{ ml: 2, minWidth: 32, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        {isCorrect ? (
                          <CheckCircleIcon sx={{ color: 'green', fontSize: 28 }} />
                        ) : null}
                      </Box>
                    </Box>
                  );
                })}
              </Paper>
            ))}
          </Box>
        </Box>
      </Container>
    )
  )
}

export default App
