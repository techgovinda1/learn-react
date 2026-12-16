import React, { useState } from "react"

const initialTasks = [
  { id: 1, title: "Review the homepage", done: false },
  { id: 2, title: "Check the booking form", done: true },
  { id: 3, title: "Test the mobile menu", done: false }
]


export default function App() {
  const [tasks, setTasks] = useState(initialTasks)
  const [newTask, setNewTask] = useState("")
  const [filter, setFilter] = useState("all")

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
function addTask() {
  if (!newTask.trim()) return

  const task = {
    id: crypto.randomUUID(),
    title: newTask.trim(),
    done: false
  }

  setTasks(previous => [...previous, task])

  setNewTask("")
}
function deleteTask(id) {
  setTasks(previous =>
    previous.filter(task => task.id !== id)
  )
}

  function clearCompleted() {
    setTasks(previous => previous.filter(task => !task.done))
  }

  function handleKeyDown(event) {
    if (event.key === "Enter" && !event.repeat && !event.nativeEvent.isComposing) {
      addTask()
    }
  }

  const filteredTasks = tasks.filter(task => {
    if (filter === "completed") return task.done
    if (filter === "pending") return !task.done

    return true
  })

  return (
    <main>
      <small>Day 03 · React state</small>
      <h1>Task manager</h1>
      <input
        type="text"
        aria-label="New task"
        onKeyDown={handleKeyDown}
        placeholder="Enter a new task"
        value={newTask}
        onChange={e => setNewTask(e.target.value)}
      />

      <button onClick={addTask} disabled={!newTask.trim()}>
        Add Task
      </button>
      <p role="status">
        {tasks.length === 0 ? "No tasks available" : `${completed} of ${tasks.length} completed`}
      </p>
      {tasks.length > 0 && (
        <progress aria-label="Completed tasks" value={completed} max={tasks.length} />
      )}
      <div className="filters">
        <button onClick={() => setFilter("all")}>
          All
        </button>

        <button onClick={() => setFilter("completed")}>
          Completed
        </button>

        <button onClick={() => setFilter("pending")}>
          Pending
        </button>
      </div>
      <ul>
        {filteredTasks.map(task => (
          <li key={task.id}>
            <label>
              <input type="checkbox" checked={task.done}
                onChange={() => toggleTask(task.id)} />
              <span>{task.title}</span>
            </label>
            <button className="delete" onClick={() => deleteTask(task.id)}>Delete</button>
          </li>
        ))}
      </ul>
      {tasks.length > 0 && completed === tasks.length && (
        <p>Congratulations! All tasks completed.</p>
      )}
      <div className="button-button">
        {/* <button onClick={() => setTasks(initialTasks)}>Reset Tasks</button> */}
        <button onClick={toggleAllTasks} disabled={!tasks.length}>Toggle All</button>
        <button onClick={markAllComplete} disabled={completed=== tasks.length}>Mark All Complete</button>
        <button onClick={markAllInComplete} disabled={!completed}>Mark All Incomplete</button>
        <button onClick={clearCompleted} disabled={!completed}>Clear Completed</button>
        <button className="delete" onClick={() => setTasks([])} disabled={!tasks.length}>Delete All</button>
      </div>
      {tasks.length > 0 && <p role="status">{remaining} of {tasks.length} Remaining</p>}

    </main>
  )
}
