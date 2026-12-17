import React from "react";

export default function TaskItem({
    task,
    editingId,
    editTitle,
    onEditTitle,
    onToggle,
    onEdit,
    onSave,
    onCancel,
    onDelete,
    onEditKeyDown

}){
    const isEditing = editingId == task.id
    const handleDeleteAll = () => {
        const confirmDelete = window.confirm("Are you sure you want to delete all tasks?");
        onDelete(task.id);

    };
    return (
        <li className={task.done ? "completed-task" : "pending-task"}>
        {isEditing ? (
            <>
            <input
                type="text"
                value={editTitle}
                onChange={e => onEditTitle(e.target.value)}
                onKeyDown={onEditKeyDown}
                autoFocus
                
            />

            <button
                onClick={onSave}
                disabled={!editTitle.trim()}
            >
                Save
            </button>

            <button onClick={onCancel}>
                Cancel
            </button>
            </>
        ) : (
            <>
            <label>
                <input
                type="checkbox"
                checked={task.done}
                onChange={() => onToggle(task.id)}
                />

                <span>{task.title}</span>
            </label>

            <button onClick={() => onEdit(task)}>
                Edit
            </button>

            <button
                className="delete"
                onClick={handleDeleteAll}
            >
                Delete
            </button>
            </>
        )}
        </li>
    )
}