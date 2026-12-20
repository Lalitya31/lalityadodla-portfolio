
function Navigation({ onGroundFloor, onFirstFloor }) {
  return (
    <nav className="floor-navigation">
      <button onClick={onGroundFloor}>
        Ground Floor
      </button>

      <button onClick={onFirstFloor}>
        First Floor
      </button>
    </nav>
  );
}

export default Navigation;
