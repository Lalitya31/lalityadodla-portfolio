
function ProjectTerminal({ project, onClose }) {
  if (!project) return null;

  return (
    <div
      className="project-terminal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <section
        className="project-terminal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-terminal-title"
      >
        <div className="terminal-titlebar">
          <div className="terminal-controls">
            <span />
            <span />
            <span />
          </div>

          <span className="terminal-window-name">
            {project.fileName}
          </span>

          <button
            type="button"
            onClick={onClose}
            className="terminal-close"
            aria-label="Close project"
          >
            ×
          </button>
        </div>

        <div className="terminal-body">

          <p className="terminal-status">
            {'>'} PROJECT FILE RETRIEVED
          </p>

          <p className="terminal-category">
            {project.category}
          </p>

          <h2 id="project-terminal-title">
            {project.name}
          </h2>

          <p className="terminal-description">
            {project.description}
          </p>

          <div className="terminal-divider" />

          <p className="terminal-section-title">
            {'>'} TECHNOLOGIES USED
          </p>

          <div className="terminal-tech-stack">
            {project.techStack.map((technology) => (
              <span key={technology}>
                {technology}
              </span>
            ))}
          </div>

          <div className="terminal-divider" />

          <p className="terminal-section-title">
            {'>'} EXTERNAL RESOURCES
          </p>

          <div className="terminal-links">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                VIEW SOURCE CODE ↗
              </a>
            )}

            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
              >
                LAUNCH LIVE PROJECT ↗
              </a>
            )}

            {!project.github && !project.live && (
              <span className="terminal-unavailable">
                RESOURCE LINKS COMING SOON...
              </span>
            )}
          </div>

          <p className="terminal-footer">
            END OF FILE <span>▌</span>
          </p>

        </div>
      </section>
    </div>
  );
}

export default ProjectTerminal;
