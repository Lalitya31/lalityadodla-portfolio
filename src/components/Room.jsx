
function Room({ room, onBack }) {
  return (
    <section className="room-screen">

      <button className="back-button" onClick={onBack}>
        ← Back to the building
      </button>

      <div className="room-content">
        <p className="room-label">WELCOME TO</p>

        <h1>{room.name}</h1>

        <p>{room.description}</p>

        <div className="room-placeholder">
          <span>✦</span>
          <p>This little corner is still being created.</p>
        </div>
      </div>

    </section>
  );
}

export default Room;
