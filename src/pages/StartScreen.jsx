
function StartScreen({ onPlay }) {
  return (
    <section className="start-screen">

      <div className="start-stars" aria-hidden="true">
        ✦
      </div>

      <div className="start-content">
        <p className="start-eyebrow">
          A PERSONAL INTERACTIVE EXPERIENCE
        </p>

        <h1>
          A Little World
          <br />
          of My Own
        </h1>

        <p className="start-description">
          A collection of places, projects, thoughts
          and little things that make me, me.
        </p>

        <button
          type="button"
          className="play-button"
          onClick={onPlay}
        >
          PLAY <span>→</span>
        </button>

        <p className="start-hint">
          Come on in. There's a lot to explore.
        </p>
      </div>

    </section>
  );
}

export default StartScreen;
