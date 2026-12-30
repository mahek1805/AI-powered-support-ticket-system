
import { useState } from "react";

type Task = {
  id: string;
  title: string;
  done: boolean;
};

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [text, setText] = useState("");
  const [search, setSearch] = useState("");

  // Add a new task without mutating the existing array
  function addTask() {
    if (text.trim() === "") return;

    const newTask: Task = {
      id: crypto.randomUUID(),
      title: text.trim(),
      done: false,
    };

    setTasks((prevTasks) => [...prevTasks, newTask]);
    setText("");
  }

  // Toggle task completion using its stable id
  function toggleTask(id: string) {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id
          ? { ...task, done: !task.done }
          : task
      )
    );
  }

  // Delete only the selected task
  function deleteTask(id: string) {
    setTasks((prevTasks) =>
      prevTasks.filter((task) => task.id !== id)
    );
  }

  const completedTasks = tasks.filter(
    (task) => task.done
  ).length;

  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto max-w-xl rounded-2xl bg-white p-6 shadow-lg">

        <h1 className="mb-2 text-3xl font-bold text-slate-800">
          My To-Do List
        </h1>

        <p className="mb-6 text-slate-500">
          Organize your daily tasks!
        </p>

        {/* Add Task */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            addTask();
          }}
          className="mb-4 flex gap-2"
        >
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter a new task..."
            className="min-w-0 flex-1 rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-500"
          />

          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
          >
            Add
          </button>
        </form>

        {/* Search Tasks */}
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search tasks..."
          className="mb-5 w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-500"
        />

        {/* Task List */}
        <ul className="space-y-3">
          {filteredTasks.map((task) => (
            <li
              key={task.id}
              className="flex items-center justify-between rounded-lg bg-slate-50 p-3"
            >
              <button
                type="button"
                onClick={() => toggleTask(task.id)}
                className={`flex-1 text-left ${
                  task.done
                    ? "line-through text-slate-500"
                    : "text-slate-800"
                }`}
              >
                {task.done ? "✅ " : "⬜ "}
                {task.title}
              </button>

              <button
                type="button"
                onClick={() => deleteTask(task.id)}
                className="ml-3 rounded-md bg-red-500 px-3 py-2 text-white hover:bg-red-600"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>

        {/* Empty State */}
        {tasks.length === 0 && (
          <p className="py-6 text-center text-slate-500">
            No tasks yet – add one!
          </p>
        )}

        {tasks.length > 0 &&
          filteredTasks.length === 0 && (
            <p className="py-4 text-center text-slate-500">
              No matching tasks found.
            </p>
          )}

        {/* Task Counter */}
        {tasks.length > 0 && (
          <div className="mt-6 border-t border-slate-200 pt-4">
            <p className="text-center font-semibold text-slate-700">
              {completedTasks} of {tasks.length} done
            </p>

            <p className="mt-2 text-center text-sm text-slate-500">
              {tasks.length - completedTasks} tasks remaining
            </p>
          </div>
        )}

      </div>
    </main>
  );
}

export default App;
