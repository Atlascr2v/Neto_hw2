function Toolbar({ filters, selected, onSelectFilter }) {
  const handleFilterChange = (index) => onSelectFilter(index);
  return (
    <div className="toolbar">
      {filters.map((filterItem, index) => (
        <button
          key={index}
          className={"toolbar-btn"}
          onClick={() => handleFilterChange(index)}
        >
          {filterItem}
        </button>
      ))}
    </div>
  );
}

export default Toolbar;


