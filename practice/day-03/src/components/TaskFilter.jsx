import React from "react";

export default function TaskFilter({
    search,
    onSearch,
    filter,
    onFilter,
    total,
    filteredCount
}) {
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
            
            <button
                className={filter === "all" ? "active" : ""}
                onClick={() => onFilter("all")}
            >
                All
            </button>

            <button className={ filter === "completed" ? "active":"" } onClick={() => onFilter("completed")}>
            Completed
            </button>

            <button className={ filter === "pending" ? "active":"" } onClick={() => onFilter("pending")}>
            Pending
            </button>
            
        </div>
        
        <p>Showing {filteredCount} of {total} tasks</p>
            
      </div>
    )
}