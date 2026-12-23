
function ProjectBook({ project, index, onClick }) {
  return (
    <button
      type="button"
      className="project-book"
      style={{
        '--book-color': project.color,
        '--book-index': index,
      }}
      onClick={() => onClick(project)}
      aria-label={`Open project ${project.name}`}
      title={`Explore ${project.name}`}
    >
      <span className="book-spine-decoration">✦</span>

      <span className="book-spine-title">
        {project.name}
      </span>

      <span className="book-spine-decoration">✦</span>
    </button>
  );
}

export default ProjectBook;
