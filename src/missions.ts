export type TeamId = 'rod' | 'gul' | 'bla' | 'gron';

export interface Team {
  id: TeamId;
  name: string;
  color: string;
  textColor: string;
}

export interface Mission {
  title: string;
  text: string;
  // Text ovanför svarsrutan
  prompt: string;
  // Ledtrådar som bara visas för respektive lag
  clues?: Record<TeamId, string[]>;
  // Alternativ som laget väljer mellan
  options?: { name: string; text: string }[];
  // Rätt svar per lag. Endast siffror.
  codes: Record<TeamId, string>;
}

export const teams: Team[] = [
  { id: 'rod', name: 'Röd', color: '#c62828', textColor: '#fff' },
  { id: 'gul', name: 'Gul', color: '#fdd835', textColor: '#1a1a1a' },
  { id: 'bla', name: 'Blå', color: '#1565c0', textColor: '#fff' },
  { id: 'gron', name: 'Grön', color: '#2e7d32', textColor: '#fff' },
];

// Lägg till nya uppdrag sist i listan. De visas i den här ordningen.
export const missions: Mission[] = [
  {
    title: 'Bygguppdraget',
    text: 'Bygg ett torn av papper och tejp, lego eller spaghetti och marshmallows. Det ska vara minst 30 cm högt och bära en mandarin i 10 sekunder.',
    prompt: 'Klara? Visa en vuxen, så får ni koden.',
    codes: { rod: '4', gul: '5', bla: '2', gron: '7' },
  },
  {
    title: 'Kodknäckaren',
    text: 'Vilken siffra är raketen?',
    prompt: 'Skriv ert svar:',
    clues: {
      rod: ['🎈 + 🎈 = 4', '🎈 + ⭐ = 7', '⭐ + 🚀 = 11'],
      gul: ['🎈 + 🎈 = 10', '🎈 + ⭐ = 7', '⭐ + 🚀 = 11'],
      bla: ['🎈 + 🎈 = 6', '🎈 + ⭐ = 7', '⭐ + 🚀 = 12'],
      gron: ['🎈 + 🎈 = 8', '🎈 + ⭐ = 10', '⭐ + 🚀 = 9'],
    },
    codes: { rod: '6', gul: '9', bla: '8', gron: '3' },
  },
  {
    title: 'Tv-spelsuppdraget',
    text: 'Välj ett av spelen och samarbeta!',
    prompt: 'Klara? Visa en vuxen, så får ni siffran.',
    options: [
      { name: 'Minecraft', text: 'Bygg "2027" och en uppskjutningsramp.' },
      { name: 'Mario Kart', text: 'Kör ett varv var och samla minst 10 mynt tillsammans.' },
      { name: 'Dansspel', text: 'Klara en låt ihop.' },
    ],
    codes: { rod: '1', gul: '6', bla: '3', gron: '8' },
  },
  {
    title: 'Bokstavsjakten',
    text: 'Hitta tre gömda lappar i er lagfärg. Gör fem stjärnhopp för varje lapp ni hittar. Lägg sedan bokstäverna så att de blir ett sifferord.',
    prompt: 'Vilket tal blev det? Skriv det som en siffra:',
    codes: { rod: '7', gul: '1', bla: '5', gron: '2' },
  },
];
