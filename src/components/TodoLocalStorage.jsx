import React, { useState, useEffect } from 'react';

const TodoLocalStorage = () => {

    const [task, setTask] = useState("");
    const [tasks, setTasks] = useState([]);

    useEffect(() => {
        const saved = JSON.parse(
            localStorage.getItem("tasks")
        );

        if (saved) {
            setTasks(saved);
        }
    }, []);

    // Add Task
    const addTask = () => {

        if (task.trim() === "") {
            alert("Please enter a task");
            return;
        }

        const newTasks = [...tasks, task];

        setTasks(newTasks);

        localStorage.setItem(
            "tasks",
            JSON.stringify(newTasks)
        );

        setTask("");
    };

    const deleteTask = (index) => {
        const updatedTasks = tasks.filter(
            (t, i) => i !== index
        );

        setTasks(updatedTasks);

        localStorage.setItem(
            "tasks",
            JSON.stringify(updatedTasks)
        );
    };

    return (
        <div className="container mt-4">
            <div className="row">
                <div className="col-md-6 border border-primary p-4">

                  

                    <input
                        type="text"
                        value={task}
                        className="form-control mb-3"
                        placeholder="Enter Task"
                        onChange={(e) => setTask(e.target.value)}
                    />

                    <button
                        className="btn btn-primary"
                        onClick={addTask}
                    >
                        Add Task
                    </button>

                    <ul className="mt-3">
                        {tasks.map((t, i) => (
                            <li key={i} className="mb-2">
                                {t}
                                <button
                                    className="btn  btn-sm ms-3"
                                    onClick={() => deleteTask(i)}
                                >
                                   
                                </button>
                            </li>
                        ))}
                    </ul>

                </div>
            </div>
        </div>
    );
};

export default TodoLocalStorage;