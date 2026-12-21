
import { rooms } from '../data/rooms';

import RoomHitbox from './RoomHitbox';
import Character from './Character';

function Building({
  onOpenRoom,
  characterPosition,
  facing,
  activeFloor,
  moving,
}) {
  return (
    <div className="building-stage">

      <img
        className="building-artwork"
        src={`${import.meta.env.BASE_URL}assets/building-world.png`}
        alt="Two-storey pixel-art building"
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

        <Character
          position={characterPosition}
          facing={facing}
        />

      </div>

    </div>
  );
}

export default Building;
