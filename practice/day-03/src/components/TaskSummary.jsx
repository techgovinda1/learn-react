import React from "react";

export default function TaskSummary({
    total,
    completed,
    remaining
}) {
    const percentage = total > 0
      ? Math.round((completed / total) * 100)
      : 0

    return (
    <div className="task-summary">
      <p>Total Tasks: {total}</p>
      <p>Completed: {completed}</p>
      <p>Remaining: {remaining}</p>
      

      {total > 0 && (
        <div className="progress-container">
            <progress
                value={completed}
                max={total}
                aria-label="Task progress"
            />

            <span>{percentage}%</span>
        </div>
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