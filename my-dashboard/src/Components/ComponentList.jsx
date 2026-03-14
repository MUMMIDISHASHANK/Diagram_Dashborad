const ComponentList = ({ components, selectedId, onSelect }) => (
  <div className="border p-3">
    <h3>Components</h3>

    {components.map(c => (
      <div
        key={c.id}
        onClick={() => onSelect(c.id)}
        className={selectedId === c.id ? "bg-blue-200 p-2" : "p-2"}
      >
        {c.name}
      </div>
    ))}
  </div>
);

export default ComponentList;