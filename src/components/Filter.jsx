import { useState } from "react";
import FilterButton from "./FilterButton";

const Filter = ({filter, setFilter}) => {

  

  return (
    <>
      <div className="flex flex-wrap gap-3 mb-5">
        <FilterButton onClick={() => setFilter("all")}>
            All
        </FilterButton>

        <FilterButton onClick={() => setFilter("urgent")}>
            Urgent
        </FilterButton>

        <FilterButton onClick={() => setFilter("pending")}>
            Pending
        </FilterButton>

        <FilterButton onClick={() => setFilter("completed")}>
            Completed
        </FilterButton>

        <FilterButton onClick={() => setFilter("overdue")}>
            Overdue
        </FilterButton>
      </div>
    </>
  )
}

export default Filter;