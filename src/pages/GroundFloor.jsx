
import Building from '../components/Building';
import Door from '../components/Door';

const rooms = [
  {
    id: 'workshop',
    name: 'The Workshop',
    description: 'Projects & Builds',
  },
  {
    id: 'research',
    name: 'The Library',
    description: 'Research & Ideas',
  },
  {
    id: 'command',
    name: 'Command Room',
    description: 'Leadership & Genesis',
  },
  {
    id: 'study',
    name: 'The Study',
    description: 'Academics & Skills',
  },
  {
    id: 'gallery',
    name: 'The Gallery',
    description: 'Achievements',
  },
  {
    id: 'entrance',
    name: 'Entrance Hall',
    description: 'About & Contact',
  },
];

function GroundFloor({ onOpenRoom }) {
  return (
    <Building>

      <section className="floor-section">
        <h2>THE GROUND FLOOR</h2>
        <p>Where ideas become reality.</p>

        <div className="rooms-grid">
          {rooms.map((room) => (
            <Door
              key={room.id}
              name={room.name}
              description={room.description}
              onClick={() => onOpenRoom(room)}
            />
          ))}
        </div>
      </section>

    </Building>
  );
}

export default GroundFloor;
