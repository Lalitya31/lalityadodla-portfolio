
function Navigation({ activeFloor, onChange }) {
  const options = [
    { id: 'all', label: 'Entire World', icon: '✦' },
    { id: 'upper', label: 'Personal World', icon: '☾' },
    { id: 'ground', label: 'Professional World', icon: '⌘' },
  ];

  return (
    <nav className="world-navigation" aria-label="Explore floors">
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          className={
            activeFloor === option.id ? 'nav-active' : ''
          }
          onClick={() => onChange(option.id)}
        >
          <span>{option.icon}</span>
          {option.label}
        </button>
      ))}
    </nav>
  );
}

export default Navigation;
