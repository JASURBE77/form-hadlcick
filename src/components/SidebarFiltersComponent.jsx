import React from "react";

const SidebarFiltersComponent = () => {
  const filters = ["Status", "Price", "Collections", "Chains", "Categories"];

  return (
    <div className="bg-[#1c1f3a] text-white w-64 p-5 rounded-xl">
      <h2 className="text-lg font-bold mb-4">Filters</h2>
      {filters.map((f, i) => (
        <details key={i} className="mb-3">
          <summary className="cursor-pointer font-semibold">{f}</summary>
          <div className="ml-3 text-gray-400 text-sm">
       
          </div>
        </details>
      ))}
    </div>
  );
};

export default SidebarFiltersComponent;
