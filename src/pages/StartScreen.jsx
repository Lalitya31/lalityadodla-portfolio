
function StartScreen({ onPlay }) {
  return (
    <main className="start-screen">
      <img
        className="start-screen-art"
        src={`${import.meta.env.BASE_URL}assets/title-screen.png`}
        alt="A cozy retro pixel-art computer desk"
        draggable="false"
      />

      <button
        className="start-play-button"
        onClick={onPlay}
        aria-label="Play and enter my portfolio"
      >
        <span className="play-button-label">PLAY</span>
      </button>

      <div className="start-screen-hint">
        BEST EXPERIENCED WITH CURIOSITY ✦
      </div>
    </main>
  );
}

export default StartScreen;
