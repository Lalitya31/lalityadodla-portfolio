
import { useState } from 'react';

import StartScreen from './pages/StartScreen';
import GroundFloor from './pages/GroundFloor';
import FirstFloor from './pages/FirstFloor';
import Room from './components/Room';

function App() {
  const [screen, setScreen] = useState('start');
  const [activeRoom, setActiveRoom] = useState(null);

  const enterWorld = () => {
    setScreen('building');
  };

  const openRoom = (room) => {
    setActiveRoom(room);
    setScreen('room');
  };

  const goBack = () => {
    setActiveRoom(null);
    setScreen('building');
  };

  return (
    <main>
      {screen === 'start' && (
        <StartScreen onPlay={enterWorld} />
      )}

      {screen === 'building' && (
        <>
          <GroundFloor onOpenRoom={openRoom} />
          <FirstFloor onOpenRoom={openRoom} />
        </>
      )}

      {screen === 'room' && activeRoom && (
        <Room room={activeRoom} onBack={goBack} />
      )}
    </main>
  );
}

export default App;
