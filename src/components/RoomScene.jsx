
import WorkshopScene from './scenes/WorkshopScene';
import ResearchLibraryScene from './scenes/ResearchLibraryScene';

function RoomScene({ room, onExit }) {
  if (room.id === 'workshop') {
    return <WorkshopScene onExit={onExit} />;
  }

  if (room.id === 'research') {
    return <ResearchLibraryScene onExit={onExit} />;
  }

  return (
    <main className="room-scene room-placeholder">
      <span className="room-scene-eyebrow">
        YOU HAVE ENTERED
      </span>

      <h1>{room.name}</h1>

      <p>{room.subtitle}</p>

      <button
        className="room-exit-button"
        type="button"
        onClick={onExit}
      >
        ← Return to the building
      </button>
    </main>
  );
}

export default RoomScene;
