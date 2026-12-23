
import { useState } from 'react';

const workshopObjects = [
  {
    id: 'computer',
    name: 'The Workstation',
    symbol: '▣',
    description:
      'The heart of the workshop. A place for coding, experimenting and bringing ideas to life.',
  },
  {
    id: 'projects',
    name: 'Project Board',
    symbol: '▤',
    description:
      'A collection of things built, experiments explored and ideas brought into existence.',
  },
  {
    id: 'bookshelf',
    name: 'The Bookshelf',
    symbol: '▥',
    description:
      'Languages, frameworks, algorithms and all the little things learned along the way.',
  },
  {
    id: 'notebook',
    name: 'The Idea Notebook',
    symbol: '✎',
    description:
      'Unfinished ideas, sketches, plans and the occasional wonderfully ambitious thought.',
  },
];

function WorkshopScene({ onExit }) {
  const [selectedObject, setSelectedObject] = useState(null);

  return (
    <main className="room-scene workshop-scene">

      <header className="room-scene-header">
        <div>
          <span className="room-scene-eyebrow">
            GROUND FLOOR · ROOM 01
          </span>

          <h1>The Workshop</h1>

          <p>Where ideas become things.</p>
        </div>

        <button
          className="room-exit-button"
          onClick={onExit}
          type="button"
        >
          <span>←</span>
          Back to the building
        </button>
      </header>

      <section className="workshop-environment">

        <div className="workshop-window">
          <span>✦</span>
          <span>✧</span>
          <span>·</span>
        </div>

        <div className="workshop-shelf">
          <span>HTML</span>
          <span>CSS</span>
          <span>JS</span>
          <span>React</span>
          <span>Ideas</span>
        </div>

        <div className="workshop-desk">
          <div className="workshop-monitor">
            <div className="monitor-topbar">
              <span />
              <span />
              <span />
            </div>

            <div className="monitor-content">
              <p>hello, world!</p>
              <p>building something wonderful...</p>
              <span className="monitor-cursor">▌</span>
            </div>
          </div>

          <div className="workshop-keyboard">▰ ▰ ▰ ▰ ▰ ▰</div>
          <div className="workshop-mug">☕</div>
        </div>

        <div className="workshop-floor">
          <span>✦</span>
          <span>✧</span>
          <span>⌘</span>
        </div>

        <div className="workshop-interactions">
          {workshopObjects.map((object) => (
            <button
              type="button"
              key={object.id}
              className={`workshop-object workshop-object-${object.id}`}
              onClick={() => setSelectedObject(object)}
              aria-label={`Explore ${object.name}`}
            >
              <span className="workshop-object-symbol">
                {object.symbol}
              </span>

              <span className="workshop-object-label">
                {object.name}
              </span>
            </button>
          ))}
        </div>

      </section>

      {selectedObject && (
        <div
          className="object-popup-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedObject(null);
            }
          }}
        >
          <section className="object-popup" role="dialog" aria-modal="true">
            <button
              className="object-popup-close"
              type="button"
              onClick={() => setSelectedObject(null)}
              aria-label="Close"
            >
              ×
            </button>

            <span className="object-popup-symbol">
              {selectedObject.symbol}
            </span>

            <p className="room-scene-eyebrow">
              YOU FOUND SOMETHING
            </p>

            <h2>{selectedObject.name}</h2>

            <p>{selectedObject.description}</p>
          </section>
        </div>
      )}

    </main>
  );
}

export default WorkshopScene;
