function Character({ position, facing, moving }) {
  const characterImage = moving
    ? 'character-walking.gif'
    : 'character-idle.png';

  return (
    <div
      className={`world-character facing-${facing}`}
      style={{
        left: `${position.x}%`,
        top: `${position.y}%`,
      }}
    >
      <img
        src={`${import.meta.env.BASE_URL}assets/${characterImage}`}
        alt="Portfolio character"
        draggable="false"
      />
    </div>
  );
}

export default Character;