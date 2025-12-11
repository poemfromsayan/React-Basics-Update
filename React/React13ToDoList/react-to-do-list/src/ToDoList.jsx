import React, {useState} from 'react';

function ToDoList() {

    const [tasks, setTasks] = useState([]);
    const [newTask, setNewTask] = useState('');

    function HandleInputChange(e) {

        setNewTask(e.target.value);

    }

    function AddTask() {

        if(newTask.trim() !== '') {

            setTasks(t => [...t, newTask]);
            setNewTask('');

        }

    }

    function RemoveTask(index) {

        const updatedTasks = tasks.filter((_, i) => i !== index);
        setTasks(updatedTasks);

    }

    function MoveTaskUp(index) {

        if (index > 0) {

            const updatedTasks = [...tasks];
            [updatedTasks[index - 1], updatedTasks[index]] = [updatedTasks[index], updatedTasks[index - 1]];
            setTasks(updatedTasks);

        }

    }

    function MoveTaskDown(index) {

        if (index < tasks.length - 1) {

            const updatedTasks = [...tasks];
            [updatedTasks[index + 1], updatedTasks[index]] = [updatedTasks[index], updatedTasks[index + 1]];
            setTasks(updatedTasks);

        }

    }

    return (

        <div className='to-do-list'>

            <h1>To-Do List</h1>

            <input

                type="text"

                value={newTask}

                placeholder='Enter a task...'

                onChange={HandleInputChange}

            />

            <button className='add-btn' onClick={AddTask}>Add Task</button>

            <ol>

                {tasks.map((task, index) => (

                    <li key={index}>

                        <span className='text'>{task}</span>
                        
                        <button className='remove-btn' onClick={() => RemoveTask(index)}> Remove </button>

                        <button className='moveup-btn' onClick={() => MoveTaskUp(index)}> Up </button>

                        <button className='movedown-btn' onClick={() => MoveTaskDown(index)}> Down </button>

                    </li>

                ))}

            </ol>

        </div>

    )

}

export default ToDoList;