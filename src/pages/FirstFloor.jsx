
import Building from '../components/Building';
import Door from '../components/Door';

const rooms = [
  {
    id: 'history',
    name: 'History Room',
    description: 'Stories of the past',
  },
  {
    id: 'philosophy',
    name: "The Thinker's Room",
    description: 'Questions & Philosophy',
  },
  {
    id: 'psychology',
    name: 'The Human Mind',
    description: 'Psychology & People',
  },
  {
    id: 'art',
    name: "Van Gogh's Studio",
    description: 'Art & Creativity',
  },
  {
    id: 'koi',
    name: 'The Koi Garden',
    description: 'A little Japanese corner',
  },
  {
    id: 'writing',
    name: "The Writer's Nook",
    description: 'Poetry & Words',
  },
  {
    id: 'cinema',
    name: 'The Cinema Room',
    description: 'Films & Stories',
  },
];

function FirstFloor({ onOpenRoom }) {
  return (
    <Building>

      <section className="floor-section">
        <h2>THE FIRST FLOOR</h2>
        <p>Everything that exists beyond the code.</p>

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

export default FirstFloor;
