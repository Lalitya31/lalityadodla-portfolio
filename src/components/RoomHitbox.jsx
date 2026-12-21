
import RoomLabel from './RoomLabel';

function RoomHitbox({
  room,
  onClick,
  isDimmed,
  moving,
  isActive,
}) {
  return (
    <button
      type="button"
      className={`room-hitbox
        ${isDimmed ? 'room-dimmed' : ''}
        ${isActive ? 'room-active' : ''}
      `}
      style={{
        left: `${room.x}%`,
        top: `${room.y}%`,
        width: `${room.w}%`,
        height: `${room.h}%`,
      }}
      onClick={() => onClick(room)}
      disabled={moving || isDimmed}
      aria-label={`Enter ${room.name}`}
      title={`Explore ${room.name}`}
    >
      <span className="room-hover-indicator" />
      <RoomLabel room={room} />
    </button>
  );
}

export default RoomHitbox;
