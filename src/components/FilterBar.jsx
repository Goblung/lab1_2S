import './FilterBar.css';

function FilterBar({ currentFilter, onFilterChange }) {
  const leftFilters = ['Все задачи', 'Активные задачи'];
  const rightFilters = ['Завершенные задачи'];

  return (
    <div className="filter-bar">
      <div className="filter-group filter-group-left">
        {leftFilters.map((filter) => (
          <span
            key={filter}
            className={`filter-item ${currentFilter === filter ? 'active' : ''}`}
            onClick={() => onFilterChange(filter)}
            data-text={filter}
          >
            {filter}
          </span>
        ))}
      </div>
      <div className="filter-group filter-group-right">
        {rightFilters.map((filter) => (
          <span
            key={filter}
            className={`filter-item ${currentFilter === filter ? 'active' : ''}`}
            onClick={() => onFilterChange(filter)}
            data-text={filter}
          >
            {filter}
          </span>
        ))}
      </div>
    </div>
  );
}

export default FilterBar;
