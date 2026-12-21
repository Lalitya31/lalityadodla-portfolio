
function Character({ position }) {
  return (
    <div
      className="world-character"
      style={{
        left: `${position.x}%`,
        top: `${position.y}%`,
      }}
      aria-label="Your pixel character"
    >
      <img
        src={`${import.meta.env.BASE_URL}assets/character-walking.gif`}
        alt=""
        draggable="false"
      />
    </div>
  );
}

export default Character;
