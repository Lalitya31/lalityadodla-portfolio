
function Character({ className = '', facing = 'right' }) {
  return (
    <div className={`character ${className}`}>
      <img
        src={`${import.meta.env.BASE_URL}assets/character-walking.gif`}
        alt="My pixel character"
        className={facing === 'left' ? 'character-flipped' : ''}
      />
    </div>
  );
}

export default Character;
