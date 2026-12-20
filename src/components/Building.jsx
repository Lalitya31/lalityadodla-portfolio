
import Character from './Character';

function Building({ children }) {
  return (
    <section className="building-world">

      <div className="building">

        <div className="building-roof">
          <span>MY LITTLE WORLD</span>
        </div>

        <div className="building-interior">
          {children}
        </div>

        <div className="building-foundation" />

      </div>

      <Character className="building-character" />

    </section>
  );
}

export default Building;
