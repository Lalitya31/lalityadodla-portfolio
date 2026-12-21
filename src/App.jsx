
import { useState } from 'react';

import StartScreen from './pages/StartScreen';
import World from './pages/World';

function App() {
  const [started, setStarted] = useState(false);

  return (
    <>
      {!started ? (
        <StartScreen onPlay={() => setStarted(true)} />
      ) : (
        <World />
      )}
    </>
  );
}

export default App;
