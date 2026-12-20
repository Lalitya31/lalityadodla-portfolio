
function Door({ name, description, onClick }) {
  return (
    <button className="room-door" onClick={onClick}>
      <span className="door-name">{name}</span>
      <span className="door-description">{description}</span>
      <span className="door-knob">●</span>
    </button>
  );
}

export default Door;
