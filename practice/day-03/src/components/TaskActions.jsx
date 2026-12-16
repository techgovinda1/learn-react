import React from "react"

export default function TaskActions({
    onToggleAll,
    onCompleteAll,
    onIncompleteAll,
    onClearCompleted,
    onDeleteAll,
    total,
    completed
}){
   return(

        <div className="button-button">
            {/* <button onClick={() => setTasks(initialTasks)}>Reset Tasks</button> */}
            <button onClick={onToggleAll} disabled={total === 0}>Toggle All</button>
            <button onClick={onCompleteAll} disabled={completed=== total}>Mark All Complete</button>
            <button onClick={onIncompleteAll} disabled={!completed}>Mark All Incomplete</button>
            <button onClick={onClearCompleted} disabled={!completed}>Clear Completed</button>
            <button className="delete" onClick={onDeleteAll} disabled={!total}>Delete All</button>
        </div>

   )

}