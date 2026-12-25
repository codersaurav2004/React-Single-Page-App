import { FILTERS } from '../tasks.js';

const LABELS = { all: 'All', active: 'Active', done: 'Done' };

export default function FilterBar({ filter, onChange }) {
  return (
    <div className="filters" role="group" aria-label="Show">
      {FILTERS.map((name) => (
        <button
          key={name}
          type="button"
          aria-pressed={name === filter}
          onClick={() => onChange(name)}
        >
          {LABELS[name]}
        </button>
      ))}
    </div>
  );
}
