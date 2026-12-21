
function RoomLabel({ room }) {
  return (
    <span className="room-label">
      <span className="room-label-name">{room.name}</span>
      <span className="room-label-subtitle">{room.subtitle}</span>
    </span>
  );
}

export default RoomLabel;
