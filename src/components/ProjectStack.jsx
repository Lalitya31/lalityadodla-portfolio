
import { projects } from '../data/projects';
import ProjectBook from './ProjectBook';

function ProjectStack({ onSelectProject }) {
  return (
    <section
      className="project-stack"
      aria-label="My project collection"
    >
      <div className="project-stack-heading">
        <span>✦</span>
        THE THINGS I'VE BUILT
      </div>

      <div className="project-stack-books">
        {projects.map((project, index) => (
          <ProjectBook
            key={project.id}
            project={project}
            index={index}
            onClick={onSelectProject}
          />
        ))}
      </div>

      <p className="project-stack-hint">
        PICK A BOOK TO EXPLORE
      </p>
    </section>
  );
}

export default ProjectStack;
