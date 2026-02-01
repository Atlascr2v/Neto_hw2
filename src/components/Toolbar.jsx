function Toolbar({ filters, selected, onSelectFilter }) {
  const handleFilterChange = (index) => onSelectFilter(index);
  return (
    <div className="toolbar">
      {filters.map((filterItem, index) => (
        <button
          key={index}
          //special style for active button
          className={
            `toolbar-btn ${index === selected ? "toolbar-btn-active" : ""}`
          }
          onClick={() => handleFilterChange(index)}
        >
          {filterItem}
        </button>
      ))}
    </div>
  );
}

export default Toolbar;


