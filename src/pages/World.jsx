
import { useState } from 'react';

import Building from '../components/Building';
import Navigation from '../components/Navigation';

function World() {
  const [activeFloor, setActiveFloor] = useState('all');
  const [activeRoom, setActiveRoom] = useState(null);

  const [characterPosition, setCharacterPosition] = useState({
    x: 84,
    y: 88,
  });

  const [facing, setFacing] = useState('left');

  function openRoom(room) {
    const targetX = room.x + room.w / 2;
    const targetY = room.y + room.h * 0.82;

    // Determine which direction the character should face.
    setFacing(
      targetX < characterPosition.x ? 'left' : 'right'
    );

    setCharacterPosition({
      x: targetX,
      y: targetY,
    });

    setActiveRoom(room);
  }

  function closeRoom() {
    setActiveRoom(null);
  }

  return (
    <main className="world-page">

      <header className="world-header">
        <div className="world-brand">
          <span className="brand-star">✦</span>
          <span>MY LITTLE WORLD</span>
        </div>

        <p>Choose a room and come explore.</p>
      </header>

      <Navigation
        activeFloor={activeFloor}
        onChange={setActiveFloor}
      />

      <div className="world-scroll-area">

        <div className="world-scroll-hint">
          <span>←</span>
          Scroll to explore
          <span>→</span>
        </div>

        <Building
          onOpenRoom={openRoom}
          characterPosition={characterPosition}
          facing={facing}
          activeFloor={activeFloor}
        />

      </div>

      <footer className="world-footer">
        <span>✦ A LITTLE WORLD OF MY OWN</span>
        <span>13 rooms waiting to be explored</span>
      </footer>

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

            <h1 id="room-title">
              {activeRoom.name}
            </h1>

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

    </main>
  );
}

export default World;
