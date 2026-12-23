
import { useRef, useState } from 'react';

import Building from '../components/Building';
import RoomScene from '../components/RoomScene';
import DoorTransition from '../components/DoorTransition';

import { useCharacterMovement } from '../hooks/useCharacterMovement';

function World() {
  const [currentRoom, setCurrentRoom] = useState(null);
  const [transitionPhase, setTransitionPhase] = useState(null);

  const transitionTimer = useRef(null);

  const {
    position: characterPosition,
    facing,
    moving,
    moveTo,
  } = useCharacterMovement({
    x: 84,
    y: 88,
  });

  function transitionTo(nextRoom) {
    if (transitionPhase) return;

    setTransitionPhase('closing');

    transitionTimer.current = setTimeout(() => {
      setCurrentRoom(nextRoom);
      setTransitionPhase('opening');

      transitionTimer.current = setTimeout(() => {
        setTransitionPhase(null);
      }, 650);

    }, 650);
  }

  function openRoom(room) {
    if (moving || currentRoom || transitionPhase) return;

    moveTo(room, (selectedRoom) => {
      transitionTo(selectedRoom);
    });
  }

  function exitRoom() {
    if (transitionPhase) return;

    transitionTo(null);
  }

  return (
    <main className="world-page">

      {!currentRoom ? (
        <div className="world-scroll-area">
          <Building
            onOpenRoom={openRoom}
            characterPosition={characterPosition}
            facing={facing}
            moving={moving}
            activeFloor="all"
            activeRoom={null}
          />
        </div>
      ) : (
        <RoomScene
          room={currentRoom}
          onExit={exitRoom}
        />
      )}

      <DoorTransition phase={transitionPhase} />

    </main>
  );
}

export default World;
