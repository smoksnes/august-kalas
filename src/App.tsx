import { useEffect, useState } from 'react';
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
  const QUESTIONS_PER_TEAM = 5;

  // Keep the clue sequence explicit so integer-like keys do not get re-ordered by JS
  const correctNumbers = [
    '1912', '458', '6', '20', '8',
    '30', '5', '4', '2', '7',
    '9', '600', '8000', '10', '40'
  ];

  // Message for each number in the same order as correctNumbers
  const numberMessages: Record<string, string> = {
    '1912': 'Bra jobbat! Nästa ledtråd är vid Astrids bokhylla. Hoppa dit jämnfota.',
    '458': 'Snyggt gjort! Nästa ledtråd är vid kaffebryggaren. Kryp dit.',
    '6': 'Wow! Nästa ledtråd är vid badkaret. Gå dit baklänges.',
    '20': 'Bra jobbat! Nästa ledtråd är vid skohyllan. Gå dit baklänges.',
    '8': 'Fantastiskt! Ni har klarat alla frågorna! Lek, hjälp eller vänta på era kompisar.',

    '30': 'Snyggt gjort! Nästa ledtråd är vid torktumlaren. Hoppa dit jämnfota.',
    '5': 'Wow! Nästa ledtråd är vid en stol i växthuset. Kryp dit.',
    '4': 'Bra jobbat! Nästa ledtråd är vid tvättmaskinen. Kryp dit.',
    '2': 'Snyggt gjort! Nästa ledtråd är vid pianot. Hoppa dit jämnfota.',
    '7': 'Fantastiskt!  Ni har klarat alla frågorna! Lek, hjälp eller vänta på era kompisar.',

    '9': 'Wow! Nästa ledtråd är i duschen i gröna badrummet. Gå dit baklänges.',
    '600': 'Snyggt gjort! Nästa ledtråd är vid ugnen. Kryp dit.',
    '8000': 'Bra jobbat! Nästa ledtråd är vid blommorna i växthuset. Hoppa dit jämnfota.',
    '10': 'Wow! Nästa ledtråd är vid kaminen. Gå dit baklänges.',
    '40': 'Fantastiskt!  Ni har klarat alla frågorna! Lek, hjälp eller vänta på era kompisar.',
  };
  // Double-click handler to set all numbers correct
  const handleHeaderDoubleClick = () => {
    //setValues([...correctNumbers]);
  };
  // Popup state
  const [popupOpen, setPopupOpen] = useState(false);
  const [popupMessage, setPopupMessage] = useState('');
  // Team names and card gradients
  const teams = [
    { name: 'Lag Röd', members: 'August | Illidan | Lowe | Ester', gradient: 'linear-gradient(135deg, rgba(255, 205, 205, 0.95), rgba(255, 235, 235, 0.9))' },
    { name: 'Lag Blå', members: 'Maja | Henry | Vidar | Siri', gradient: 'linear-gradient(135deg, rgba(190, 220, 255, 0.95), rgba(230, 242, 255, 0.9))' },
    { name: 'Lag Grön', members: 'Viktoria | Astrid | Svante', gradient: 'linear-gradient(135deg, rgba(195, 235, 205, 0.95), rgba(232, 248, 235, 0.9))' },
  ];
  const totalSlots = teams.length * QUESTIONS_PER_TEAM;
  const initialValues = Array(totalSlots).fill('');
  const [values, setValues] = useState<string[]>(initialValues);
  // State to track if all codes are correct
  const allCorrect = values.every((v, i) => v === correctNumbers[i]);

  useEffect(() => {
    if (!popupOpen) {
      return;
    }

    const handlePopupKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Enter') {
        setPopupOpen(false);
      }
    };

    window.addEventListener('keydown', handlePopupKeyDown);
    return () => window.removeEventListener('keydown', handlePopupKeyDown);
  }, [popupOpen]);

  // Handle digit-only input and show popup if valid
  const handleChange = (idx: number) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, '');
    setValues(values => {
      const nextValues = values.map((v, i) => i === idx ? val : v);
      const completesGame = nextValues.every((value, i) => value === correctNumbers[i]);

      if (val === correctNumbers[idx] && val !== values[idx]) {
        if (!completesGame) {
          setPopupMessage(numberMessages[val] || '');
          setPopupOpen(true);
        }
      }
      return nextValues;
    });
  };

  return (
    <>
      {/* Popup/modal */}
      {popupOpen && (
        <Box sx={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          background: 'rgba(0,0,0,0.4)',
          zIndex: 9999,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <Paper elevation={6} sx={{ p: 4, borderRadius: 3, minWidth: 300, textAlign: 'center' }}>
            <Typography variant="h5" sx={{ mb: 2 }}>{popupMessage}</Typography>
            <button
              style={{ padding: '8px 24px', fontSize: 18, borderRadius: 6, background: '#1976d2', color: 'white', border: 'none', cursor: 'pointer' }}
              onClick={() => setPopupOpen(false)}
            >Stäng</button>
          </Paper>
        </Box>
      )}
      {allCorrect ? (
        <Container maxWidth="md" sx={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Box sx={{
            width: '100%',
            maxWidth: 760,
            p: { xs: 3, sm: 5 },
            textAlign: 'center',
            background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.82), rgba(232, 243, 250, 0.72))',
            border: '1px solid rgba(255, 255, 255, 0.7)',
            borderRadius: 3,
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.2)',
            backdropFilter: 'blur(6px)',
          }}>
                        <Typography
              variant="h4"
              component="h2"
              gutterBottom
              align="center"
              sx={{
                fontWeight: 800,
                color: '#102a43',
                textAlign: 'center',
                cursor: 'pointer',
                lineHeight: 1.2,
                textShadow: '0 1px 0 rgba(255, 255, 255, 0.8), 0 2px 5px rgba(255, 255, 255, 0.35)',
              }}
              onDoubleClick={handleHeaderDoubleClick}
            >
              Bra jobbat! Ni är verkligen riktigt bra på båtar!
            </Typography>
            <Typography
              variant="h4"
              sx={{
                mt: 2,
                fontWeight: 800,
                color: '#102a43',
                lineHeight: 1.2,
                textShadow: '0 1px 0 rgba(255, 255, 255, 0.8), 0 2px 5px rgba(255, 255, 255, 0.35)',
              }}
            >
              Skatten finns i ett litet utrymme där det kan bli väldigt varmt... Kan ni gissa var?
            </Typography>
          </Box>
        </Container>
      ) : (
        <Container maxWidth="lg">
          <Box sx={{ mt: 6 }}>
            <Typography
              variant="h2"
              component="h1"
              gutterBottom
              align="center"
              sx={{
                fontWeight: 800,
                color: '#f7fbff',
                textAlign: 'center',
                cursor: 'pointer',
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
                textShadow: '0 1px 0 rgba(15, 42, 58, 0.5), 0 0 16px rgba(146, 187, 217, 0.38)',
                mb: 4,
                filter: 'none',
                WebkitTextStroke: '0.5px rgba(24, 52, 74, 0.25)'
              }}
              onDoubleClick={handleHeaderDoubleClick}
            >
              Ange koderna
            </Typography>
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: {
                  xs: '1fr',
                  sm: '1fr 1fr',
                  md: '1fr 1fr 1fr'
                },
                gap: 4,
                justifyContent: 'center',
                alignItems: 'stretch'
              }}
            >
              {teams.map((team, teamIdx) => (
                <Paper key={team.name} elevation={3} sx={{
                  p: 2,
                  borderRadius: 2,
                  width: 290,
                  background: team.gradient,
                  border: '1px solid rgba(255,255,255,0.5)',
                  boxShadow: '0 6px 18px rgba(21, 62, 84, 0.12)',
                  mx: 'auto'
                }}>
                  <Typography variant="h6" align="center" sx={{ mb: 0.5, fontWeight: 'bold', color: 'black' }}>{team.name}</Typography>
                  <Typography variant="body2" align="center" sx={{ mb: 2, color: 'black' }}>{team.members}</Typography>
                  {values.slice(teamIdx * QUESTIONS_PER_TEAM, teamIdx * QUESTIONS_PER_TEAM + QUESTIONS_PER_TEAM).map((value: string, idx: number) => {
                    const globalIdx = teamIdx * QUESTIONS_PER_TEAM + idx;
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
                            aria-label={`Digits for ${team.name}`}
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
      )}
    </>
  );
}

export default App
