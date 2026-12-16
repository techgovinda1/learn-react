import React, {useState} from "react";

export default function TaskForm({ onAdd }){
    const [ newTask, setNewTask] = useState("")

    function handleSubmit(event){
        event.preventDefault()

        if(!newTask.trim()) return 

        onAdd(newTask.trim())

        setNewTask("")
    }

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Enter a new task"
                aria-label="New Task"
                value={newTask}
                onChange={e => setNewTask(e.target.value)}
            />
             <button
                type="submit"
                disabled={!newTask.trim()}
            >
                Add Task
            </button>

        </form>
    )
}