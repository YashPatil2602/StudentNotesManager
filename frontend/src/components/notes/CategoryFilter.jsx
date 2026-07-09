import React from "react";
import { Filter } from "lucide-react";

function CategoryFilter({
  categories = ["All"],
  value = "All",
  onChange,
}) {
  return (
    <div className="category-filter">

      <Filter
        size={18}
        className="category-filter-icon"
      />

      <select
        className="category-select"
        value={value}
        onChange={onChange}
      >

        {categories.length === 0 ? (

          <option value="All">
            All
          </option>

        ) : (

          categories.map((category) => (

            <option
              key={category}
              value={category}
            >
              {category}
            </option>

          ))

        )}

      </select>

    </div>
  );
}

export default CategoryFilter;