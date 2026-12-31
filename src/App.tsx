import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
import './App.css';
import { missions, teams } from './missions';
import type { Team, TeamId } from './missions';

const STORAGE_KEY = 'nyarsuppdrag';

interface Progress {
  teamId: TeamId | null;
  // Antal avklarade uppdrag per lag
  completed: Partial<Record<TeamId, number>>;
}

const emptyProgress: Progress = { teamId: null, completed: {} };

function loadProgress(): Progress {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? { ...emptyProgress, ...JSON.parse(saved) } : emptyProgress;
  } catch {
    return emptyProgress;
  }
}

function Clock() {
  return (
    <svg className="clock" viewBox="0 0 100 100" role="img" aria-label="Klockan har stannat">
      <circle cx="50" cy="50" r="45" fill="#fffaf0" stroke="#e8b923" strokeWidth="6" />
      {Array.from({ length: 12 }, (_, i) => (
        <line key={i} x1="50" y1="11" x2="50" y2="17" stroke="#14213d" strokeWidth="3" transform={`rotate(${i * 30} 50 50)`} />
      ))}
      {/* Klockan har stannat på fem i tolv */}
      <line x1="50" y1="50" x2="50" y2="30" stroke="#14213d" strokeWidth="5" strokeLinecap="round" transform="rotate(-2.5 50 50)" />
      <line x1="50" y1="50" x2="50" y2="20" stroke="#14213d" strokeWidth="3" strokeLinecap="round" transform="rotate(-30 50 50)" />
      <circle cx="50" cy="50" r="4" fill="#14213d" />
    </svg>
  );
}

function StartPage({ onSelect, onReset }: { onSelect: (id: TeamId) => void; onReset: () => void }) {
  return (
    <main className="panel">
      <Clock />
      <h1>Nyårsuppdrag</h1>
      <p className="lead">Vi måste rädda nyåret, nyårsklockan har stannat!</p>
      <h2>Välj ert lag</h2>
      <div className="team-grid">
        {teams.map(team => (
          <button key={team.id} className="team-button" style={{ background: team.color, color: team.textColor }} onClick={() => onSelect(team.id)}>
            {team.name}
          </button>
        ))}
      </div>
      <button className="link-button" onClick={onReset}>Nollställ (för vuxna)</button>
    </main>
  );
}

function MissionPage({ team, index, onComplete }: { team: Team; index: number; onComplete: () => void }) {
  const [code, setCode] = useState('');
  const [wrong, setWrong] = useState(false);
  const mission = missions[index];

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (code === mission.codes[team.id]) {
      onComplete();
    } else {
      setWrong(true);
      setCode('');
    }
  };

  return (
    <>
      {index > 0 && <p className="success">Rätt! Här är nästa uppdrag.</p>}
      <h1>{index + 1}. {mission.title}</h1>
      <p className="mission-text">{mission.text}</p>
      {mission.clues && (
        <ul className="clues">
          {mission.clues[team.id].map(clue => <li key={clue}>{clue}</li>)}
        </ul>
      )}
      {mission.options && (
        <ul className="options">
          {mission.options.map(option => (
            <li key={option.name}><strong>{option.name}</strong>{option.text}</li>
          ))}
        </ul>
      )}
      <form onSubmit={handleSubmit}>
        <label htmlFor="code">{mission.prompt}</label>
        <div className="code-row">
          <input
            id="code"
            value={code}
            onChange={event => { setCode(event.target.value.replace(/\D/g, '')); setWrong(false); }}
            inputMode="numeric"
            autoComplete="off"
            maxLength={8}
          />
          <button type="submit" className="submit-button" disabled={!code}>Lås upp</button>
        </div>
        <p className="error" role="alert">{wrong ? 'Det var inte rätt. Försök igen!' : ''}</p>
      </form>
    </>
  );
}

function App() {
  const [progress, setProgress] = useState<Progress>(loadProgress);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Spelet fungerar ändå, men sparas inte om sidan laddas om
    }
  }, [progress]);

  const team = teams.find(t => t.id === progress.teamId);

  if (!team) {
    return (
      <StartPage
        onSelect={teamId => setProgress(p => ({ ...p, teamId }))}
        onReset={() => {
          if (window.confirm('Vill du nollställa alla lag på den här skärmen?')) {
            setProgress(emptyProgress);
          }
        }}
      />
    );
  }

  const completed = progress.completed[team.id] ?? 0;

  return (
    <main className="panel" style={{ borderTopColor: team.color }}>
      <span className="team-badge" style={{ background: team.color, color: team.textColor }}>Lag {team.name}</span>
      {completed >= missions.length ? (
        <>
          <Clock />
          <h1>Bra jobbat!</h1>
          <p className="lead">Ni har klarat alla uppdrag! Här är er kod:</p>
          <p className="final-code">{missions.map(mission => mission.codes[team.id]).join(' ')}</p>
          <p className="lead">När alla lag är klara visar ni koderna för en vuxen. Då får ni en skattkarta, och sen är nyårsklockan räddad!</p>
        </>
      ) : (
        <MissionPage
          key={`${team.id}-${completed}`}
          team={team}
          index={completed}
          onComplete={() => setProgress(p => ({ ...p, completed: { ...p.completed, [team.id]: completed + 1 } }))}
        />
      )}
      <button className="link-button" onClick={() => setProgress(p => ({ ...p, teamId: null }))}>Till startsidan</button>
    </main>
  );
}

export default App;
