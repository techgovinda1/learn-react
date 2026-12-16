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
  const [search, setSearch] = useState("")
  const [editingId, setEditingId] = useState(null)
  const [editTitle, setEditTitle] = useState("")

  const completed = tasks.filter(task => task.done).length
  const remaining = tasks.length - completed

  function startEditing(task) {
    setEditingId(task.id)
    setEditTitle(task.title)
  }

  function saveTask() {
    if (!editTitle.trim()) return

    setTasks(previous =>
      previous.map(task =>
        task.id === editingId
          ? { ...task, title: editTitle.trim() }
          : task
      )
    )

    setEditingId(null)
    setEditTitle("")
  }

  function cancelEditing() {
    setEditingId(null)
    setEditTitle("")
  }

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

function markAllIncomplete() {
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

  function handleEditKeyDown(event) {
    if (event.repeat || event.nativeEvent.isComposing) return

    if (event.key === "Enter") {
      saveTask()
    }

    if (event.key === "Escape") {
      cancelEditing()
    }
  }

  const filteredTasks = tasks.filter(task => {
  const matchesSearch = task.title
    .toLowerCase()
    .includes(search.trim().toLowerCase())

  const matchesFilter =
    filter === "all" ||
    (filter === "completed" && task.done) ||
    (filter === "pending" && !task.done)

  return matchesSearch && matchesFilter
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

      <input
        type="text"
        placeholder="Search tasks..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
      <button
        onClick={() => setSearch("")}
        disabled={!search}
      >
        Clear Search
      </button>
      <p role="status">
        {tasks.length === 0 ? "No tasks available" : `${completed} of ${tasks.length} completed`}
      </p>
      {tasks.length > 0 && (
        <progress aria-label="Completed tasks" value={completed} max={tasks.length} />
      )}
      <div className="filters">
      <button
        className={filter === "all" ? "active" : ""}
        onClick={() => setFilter("all")}
      >
        All
      </button>

        <button onClick={() => setFilter("completed")}>
          Completed
        </button>

        <button onClick={() => setFilter("pending")}>
          Pending
        </button>
      </div>
      <p>
        Showing {filteredTasks.length} of {tasks.length} tasks
      </p>
      {tasks.length > 0 && filteredTasks.length === 0 && (
        <p>No matching tasks found.</p>
      )}

      

      <ul>
        {filteredTasks.map(task => (
          <li key={task.id}>

            {editingId === task.id ? (
              <>
                <input
                  type="text"
                  value={editTitle}
                  onChange={e => setEditTitle(e.target.value)}
                  onKeyDown={handleEditKeyDown}
                  autoFocus
                />

                <button onClick={saveTask} disabled={!editTitle.trim()}>
                  Save
                </button>

                <button onClick={cancelEditing}>
                  Cancel
                </button>
              </>
            ) : (
              <>
                <label>
                  <input
                    type="checkbox"
                    checked={task.done}
                    onChange={() => toggleTask(task.id)}
                  />

                  <span>{task.title}</span>
                </label>

                <button onClick={() => startEditing(task)}>
                  Edit
                </button>

                <button
                  className="delete"
                  onClick={() => deleteTask(task.id)}
                >
                  Delete
                </button>
              </>
            )}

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
        <button onClick={markAllIncomplete} disabled={!completed}>Mark All Incomplete</button>
        <button onClick={clearCompleted} disabled={!completed}>Clear Completed</button>
        <button className="delete" onClick={() => setTasks([])} disabled={!tasks.length}>Delete All</button>
      </div>
      {tasks.length > 0 && <p role="status">{remaining} of {tasks.length} Remaining</p>}

    </main>
  )
}
