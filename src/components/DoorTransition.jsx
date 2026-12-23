
function DoorTransition({ phase }) {
  if (!phase) return null;

  return (
    <div
      className={`door-transition door-${phase}`}
      aria-hidden="true"
    >
      <div className="door-panel door-panel-left" />
      <div className="door-panel door-panel-right" />

      <div className="door-center">
        <span>✦</span>
      </div>
    </div>
  );
}

export default DoorTransition;
