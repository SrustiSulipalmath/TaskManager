const FILTERS = [
  { value: "all", label: "All" },
  { value: "incomplete", label: "To Do" },
  { value: "completed", label: "Done" },
];

export default function FilterBar({ current, onChange }) {
  return (
    <div className="filter-bar">
      {FILTERS.map((f) => (
        <button
          key={f.value}
          className={`filter-bar__btn${current === f.value ? " filter-bar__btn--active" : ""}`}
          onClick={() => onChange(f.value)}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}
