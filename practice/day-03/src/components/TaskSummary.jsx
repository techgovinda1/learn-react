import React from "react";

export default function TaskSummary({
    total,
    completed,
    remaining
}) {
    return (
    <div className="task-summary">
      <p>Total Tasks: {total}</p>
      <p>Completed: {completed}</p>
      <p>Remaining: {remaining}</p>

      {total > 0 && (
        <progress
          value={completed}
          max={total}
          aria-label="Task progress"
        />
      )}

      {total === 0 && (
        <p>No tasks available.</p>
      )}

      {total > 0 && completed === total && (
        <p>Congratulations! All tasks completed.</p>
      )}
    </div>
    )
}