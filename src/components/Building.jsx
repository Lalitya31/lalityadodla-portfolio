
import { rooms } from '../data/rooms';

import RoomHitbox from './RoomHitbox';
import Character from './Character';

function Building({
  onOpenRoom,
  characterPosition,
  activeFloor,
}) {
  return (
    <div className="building-stage">

      <img
        className="building-artwork"
        src={`${import.meta.env.BASE_URL}assets/building-world.png`}
        alt="A two-storey pixel-art building with thirteen rooms"
        draggable="false"
      />

      <div className="building-interactions">

        {rooms.map((room) => (
          <RoomHitbox
            key={room.id}
            room={room}
            onClick={onOpenRoom}
            isDimmed={
              activeFloor !== 'all' &&
              activeFloor !== room.floor
            }
          />
        ))}

        <Character position={characterPosition} />

      </div>

    </div>
  );
}

export default Building;
