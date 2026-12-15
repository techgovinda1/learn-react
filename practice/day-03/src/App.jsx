import React, { useState } from "react"

const initialTasks = [
  { id: 1, title: "Review the homepage", done: false },
  { id: 2, title: "Check the booking form", done: true },
  { id: 3, title: "Test the mobile menu", done: false }
]


export default function App() {
  const [tasks, setTasks] = useState(initialTasks)
  const completed = tasks.filter(task => task.done).length
  const remaining = tasks.length - completed

  function toggleTask(id) {
    // Copy the clicked task and keep the others unchanged.
    setTasks(previous => previous.map(task =>
      task.id === id ? { ...task, done: !task.done } : task
    ))
  }
  function toggleAllTasks() {
    setTasks(previous => previous.map(task => ({
      ...task,
      done: !task.done
    })))
  }
  
function markAllComplete() {
  setTasks(previous =>
    previous.map(task => ({
      ...task,
      done: true
    }))
  )
}

function markAllInComplete() {
  setTasks(previous =>
    previous.map(task => ({
      ...task,
      done: false
    }))
  )
}

  return (
    <main>
      <small>Day 03 · React state</small>
      <h1>Task manager</h1>
      <p role="status">{completed} of {tasks.length} completed</p>
      <progress aria-label="Completed tasks" value={completed} max={tasks.length} />
      <ul>
        {tasks.map(task => (
          <li key={task.id}>
            <label>
              <input type="checkbox" checked={task.done}
                onChange={() => toggleTask(task.id)} />
              <span>{task.title}</span>
            </label>
          </li>
        ))}
      </ul>
      {/* Practice 1: display the remaining count and add a reset button here. */}
      {completed === tasks.length && (
        <p>Congratulations! All tasks completed.</p>
      )}
      <div className="button-button">
        {/* <button onClick={() => setTasks(initialTasks)}>Reset Tasks</button> */}
        <button onClick={toggleAllTasks}>Toggle All</button>
        <button onClick={markAllComplete} disabled={completed=== tasks.length}>Mark All Complete</button>
        <button onClick={markAllInComplete}>Mark All Incomplete</button>
      </div>
      <p role="status">{remaining} of {tasks.length} Remaining</p>

    </main>
  )
}
