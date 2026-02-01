import { useState } from "react";
import cards from "../data/cards";
import Toolbar from "./Toolbar";
import ProjectList from "./ProjectList";

const filterOptions = ["All", "Websites", "Flayers", "Business Cards"]

function Portfolio() {
  const [activeFilter, selectActiveFilter] = useState(0);

  const selectFilter  = (activeFilterId) => {
    if (activeFilterId !== activeFilter){
      selectActiveFilter(() => activeFilterId)
    }
  }

  return (
    <div className="portfolio-comp">
      <Toolbar filters={filterOptions}
      selected={activeFilter} onSelectFilter={selectFilter }/>
      <ProjectList projects={activeFilter === 0 ? cards : cards.filter((item) => item.category === filterOptions[activeFilter])} />
    </div>
  )
}

export default Portfolio;
