
import { useState } from 'react';

import ProjectStack from '../ProjectStack';
import ProjectTerminal from '../ProjectTerminal';

function WorkshopScene({ onExit }) {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <main className="workshop-fullscreen">

      <img
        className="workshop-background"
        src={`${import.meta.env.BASE_URL}assets/workshop-scene.png`}
        alt="A cosy pixel-art developer workshop at sunset"
        draggable="false"
      />

      <button
        className="workshop-back-button"
        type="button"
        onClick={onExit}
        aria-label="Return to the building"
      >
        ←
      </button>

      <ProjectStack
        onSelectProject={setSelectedProject}
      />

      <ProjectTerminal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

    </main>
  );
}

export default WorkshopScene;
