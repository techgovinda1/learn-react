import React from "react"
import TaskItem from "./TaskItem"

export default function TaskList({
  tasks,
  total,
  ...taskProps
}) {
  if (total > 0 && tasks.length === 0) {
    return <p>No matching tasks found.</p>
  }

  return (
    <ul>
      {tasks.map(task => (
        <TaskItem
          key={task.id}
          task={task}
          {...taskProps}
        />
      ))}
    </ul>
  )
}