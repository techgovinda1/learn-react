import React, { useState } from "react"
import { initialTasks } from "./data"
import TaskSummary from "./components/TaskSummary"
import TaskForm from "./components/TaskForm"
import TaskActions from "./components/TaskActions"
import TaskFilter from "./components/TaskFilter"
import TaskList from "./components/TaskList"

export default function App() {
  const [tasks, setTasks] = useState(initialTasks)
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

function addTask(title) {
  const task = {
    id: crypto.randomUUID(),
    title: title,
    done: false
  }

  setTasks(previous => [...previous, task])
}

function deleteTask(id) {
  setTasks(previous =>
    previous.filter(task => task.id !== id)
  )
}

  function clearCompleted() {
    setTasks(previous => previous.filter(task => !task.done))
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

    const handleDeleteAll = () => {
        const confirmDelete = window.confirm("Are you sure you want to delete all tasks?");
        if( confirmDelete ) {
            setTasks([])
        }

    };

  return (
    <main>
      <small>Day 03 · React state</small>
      <h1>Task manager</h1>

      <TaskForm onAdd={addTask} />
    
      <TaskSummary
        total={tasks.length}
        completed={completed}
        remaining={remaining}
      />

      <TaskFilter
        search={search}
        onSearch={setSearch}
        filter={filter}
        onFilter={setFilter}
        total={tasks.length}
        filteredCount={filteredTasks.length}
      />

      <TaskList
        tasks={filteredTasks}
        total={tasks.length}
        editingId={editingId}
        editTitle={editTitle}
        onEditTitle={setEditTitle}
        onToggle={toggleTask}
        onEdit={startEditing}
        onSave={saveTask}
        onCancel={cancelEditing}
        onDelete={deleteTask}
        onEditKeyDown={handleEditKeyDown}
      />
      
      <TaskActions
        onToggleAll={toggleAllTasks}
        onCompleteAll={markAllComplete}
        onIncompleteAll={markAllIncomplete}
        onClearCompleted={clearCompleted}
        onDeleteAll={handleDeleteAll}
        total={tasks.length}
        completed={completed}
      />

    </main>
  )
}
