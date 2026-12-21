
function Character({ position, facing }) {
  return (
    <div
      className={`world-character facing-${facing}`}
      style={{
        left: `${position.x}%`,
        top: `${position.y}%`,
      }}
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
export default Character;
