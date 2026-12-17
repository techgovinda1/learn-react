import React from "react";

export default function TaskFilter({
    search,
    onSearch,
    filter,
    onFilter,
    total,
    filteredCount
}) {

    const filters = ["all", "completed", "pending"]

    return (
        <div className="task-filter">
            <input
                type="text"
                placeholder="Search tasks..."
                value={search}
                onChange={e => onSearch(e.target.value)}
                />
            <button
                onClick={() => onSearch("")}
                disabled={!search}
                >
                Clear Search
            </button>
        <div className="filters">
            
            {filters.map((item) => (
                <button
                    className={filter === item ? "active":""}
                    key={item}
                    onClick={()=> onFilter(item)}
                >
                    {item.charAt(0).toUpperCase()+item.slice(1)}
                </button>
                )
            )}
            
        </div>
        
        <p>Showing {filteredCount} of {total} tasks</p>
            
      </div>
    )
}