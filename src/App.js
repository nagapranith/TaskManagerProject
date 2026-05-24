import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");
  const [editId, setEditId] = useState(null);

  const API = "http://localhost:5000/tasks";

  // Fetch tasks
  const fetchTasks = async () => {
    try {
      const res = await axios.get(API);
      setTasks(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Add or Update Task
  const addTask = async () => {
    if (!text.trim()) return;

    try {
      if (editId) {
        await axios.put(`${API}/${editId}`, {
          text,
        });

        setEditId(null);
      } else {
        await axios.post(API, {
          text,
          completed: false,
        });
      }

      setText("");
      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  // Delete Task
  const deleteTask = async (id) => {
    try {
      await axios.delete(`${API}/${id}`);
      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  // Complete Task
  const toggleComplete = async (task) => {
    try {
      await axios.put(`${API}/${task._id}`, {
        text: task.text,
        completed: !task.completed,
      });

      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  // Edit Task
  const editTask = (task) => {
    setText(task.text);
    setEditId(task._id);
  };

  return (
    <div className="container">
      <h1>🚀 Smart Task Manager</h1>

      <div className="input-box">
        <input
          type="text"
          placeholder="Enter your task..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <button onClick={addTask}>
          {editId ? "Update" : "Add"}
        </button>
      </div>

      <div className="task-list">
        {tasks.map((task) => (
          <div className="task" key={task._id}>
            <span
              className={task.completed ? "completed" : ""}
              onClick={() => toggleComplete(task)}
            >
              {task.text}
            </span>

            <div className="buttons">
              <button
                className="edit-btn"
                onClick={() => editTask(task)}
              >
                Edit
              </button>

              <button
                className="delete-btn"
                onClick={() => deleteTask(task._id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;