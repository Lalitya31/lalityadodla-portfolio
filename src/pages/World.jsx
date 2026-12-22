import ContactButton from '../components/ContactButton';
import { useState } from 'react';

import Building from '../components/Building';
import { useCharacterMovement } from '../hooks/useCharacterMovement';

function World() {
  const [activeRoom, setActiveRoom] = useState(null);

  const {
    position: characterPosition,
    facing,
    moving,
    moveTo,
  } = useCharacterMovement({
    x: 84,
    y: 88,
  });

  function openRoom(room) {
    if (moving || activeRoom) return;

    moveTo(room, (selectedRoom) => {
      setActiveRoom(selectedRoom);
    });
  }

  function closeRoom() {
    setActiveRoom(null);
  }

  return (
    <main className="world-page">

      <div className="world-scroll-area">
        <Building
          onOpenRoom={openRoom}
          characterPosition={characterPosition}
          facing={facing}
          moving={moving}
          activeFloor="all"
          activeRoom={activeRoom}
        />
      </div>

      {activeRoom && (
        <div
          className="room-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeRoom();
            }
          }}
        >
          <section
            className="room-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="room-title"
          >
            <button
              type="button"
              className="room-close"
              onClick={closeRoom}
              aria-label="Close room"
            >
              ×
            </button>

            <p className="room-panel-eyebrow">
              YOU HAVE ENTERED
            </p>

            <h1 id="room-title">{activeRoom.name}</h1>

            <p className="room-panel-subtitle">
              {activeRoom.subtitle}
            </p>

            <div className="room-panel-divider">✦</div>

            <p className="room-panel-description">
              {activeRoom.description}
            </p>

            <div className="room-panel-details">
              {activeRoom.details.map((detail) => (
                <div key={detail} className="room-detail">
                  <span>✦</span>
                  {detail}
                </div>
              ))}
            </div>

            <button
              type="button"
              className="room-back-button"
              onClick={closeRoom}
            >
              ← Return to the building
            </button>
          </section>
        </div>
      )}
    <ContactButton />
    </main>
  );
}

export default World;
