import react, {useState} from 'react';
import './toDoList.css';

function ToDoList() {

    const [tasks, setTasks] = useState([{ text: "Go shopping", done: false },
                                        { text: "Clean the house", done: false },
                                        { text: "Finish project", done: false }]);

    const [newTask, setNewTask] = useState("");


    function handleInputChange(event){
         setNewTask(event.target.value);     
    }

    function addTask(){
        if(newTask.trim() !== ""){
           setTasks(t => [...t, { text: newTask, done: false }]); 
           setNewTask(""); 
        }      
    }

    function deleteTask(index){
        const updatedTasks = tasks.filter((_, i) => i !== index);
        setTasks(updatedTasks);
    }

    function moveTaskUp(index){
        if(index > 0){
            const updatedTasks = [...tasks];
            [updatedTasks[index] ,updatedTasks[index - 1]] = [updatedTasks[index - 1], updatedTasks[index]];
            setTasks(updatedTasks);
        }
    }

    function moveTaskDown(index){
        if (index < tasks.length -1){
            const updatedTasks = [...tasks];
            [updatedTasks[index], updatedTasks[index + 1]] = [updatedTasks[index + 1], updatedTasks[index]];
            setTasks(updatedTasks);
        }
    }

    function toggleDone(index) {
    const updatedTasks = [...tasks];
    updatedTasks[index].done = !updatedTasks[index].done;
    setTasks(updatedTasks);
  }
    
    return(
        <div className='todo-list'>
            <h1>To Do List </h1>

            <div>
                <input type="text" placeholder="Add a new task..." value={newTask} className='input-task' onChange ={handleInputChange}/>
                <button className='add-button' onClick ={addTask}>Add </button>
            </div>

            <ol className='task-list'>
                {tasks.map((task, index) => 

                     <li key={index} className='task-item'>
                        <span className={`text ${task.done ? "done" : ""}`}>{task.text}</span> 
                        <button className='delete-button' onClick = {() => deleteTask(index)}>Delete </button>
                        <button className='move-button' onClick = {() => moveTaskUp(index)}>👆</button>
                        <button className='move-button' onClick = {() => moveTaskDown(index)}>👇</button>
                        <button className='done-button' onClick={() => toggleDone(index)}>✅</button>
                     </li>
                )}
            </ol>
        </div>
    );
}

export default ToDoList

