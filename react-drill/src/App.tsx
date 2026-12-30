
import { useState } from "react";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [tasks, setTasks] = useState<string[]>([]);
  const [newTask, setNewTask] = useState("");
  const [level, setLevel] = useState(30);

  const barColor =
    level >= 80
      ? "green"
      : level >= 40
      ? "yellow"
      : "red";

  function handleAddTask() {
    if (newTask.trim() !== "") {
      setTasks([...tasks, newTask]);
      setNewTask("");
    }
  }

  if (!isLoggedIn) {
    return (
      <main>
        <h1>Student Dashboard</h1>
        <p>Please log in to continue.</p>
        <button onClick={() => setIsLoggedIn(true)}>
          Log in
        </button>
      </main>
    );
  }

  return (
    <main>
      <h1>Welcome back, student!</h1>

      <button onClick={() => setIsLoggedIn(false)}>
        Log out
      </button>

      <h2>My Tasks</h2>

      {tasks.length === 0 && (
        <p>No tasks yet – add one</p>
      )}

      <input
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
        placeholder="Enter your task"
      />

      <button onClick={handleAddTask}>
        Add Task
      </button>

      <ul>
        {tasks.map((task, index) => (
          <li key={index}>{task}</li>
        ))}
      </ul>

      <h2>My Level: {level}</h2>

      <div
        style={{
          width: "100%",
          height: "20px",
          backgroundColor: "#ddd",
          borderRadius: "10px",
        }}
      >
        <div
          style={{
            width: `${level}%`,
            height: "100%",
            backgroundColor: barColor,
            borderRadius: "10px",
          }}
        />
      </div>

      <button
        onClick={() => setLevel((prev) => Math.min(prev + 10, 100))}
      >
        Increase Level +10
      </button>
    </main>
  );
}

export default App;
