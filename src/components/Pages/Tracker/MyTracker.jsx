
import React, { useState } from "react";

const MyTracker = () => {

  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Practice Java coding",
      category: "Learning",
      completed: true,
    },
    {
      id: 2,
      title: "Complete Spring Boot API",
      category: "Work",
      completed: false,
    },
    {
      id: 3,
      title: "React JS practice",
      category: "Learning",
      completed: false,
    },
    {
      id: 4,
      title: "Morning workout",
      category: "Fitness",
      completed: true,
    },
    {
      id: 5,
      title: "English speaking practice",
      category: "Personal",
      completed: false,
    },
  ]);

  const [newTask, setNewTask] = useState("");

  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const pendingTasks = totalTasks - completedTasks;

  const progress =
    totalTasks === 0
      ? 0
      : Math.round((completedTasks / totalTasks) * 100);

  // Add new task
  const addTask = (e) => {
    e.preventDefault();

    if (!newTask.trim()) return;

    const task = {
      id: crypto.randomUUID(),
      title: newTask.trim(),
      category: "Personal",
      completed: false,
    };

    setTasks((prev) => [...prev, task]);
    setNewTask("");
  };

  // Update task status
  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  // Delete task
  const deleteTask = (id) => {
    setTasks((prev) =>
      prev.filter((task) => task.id !== id)
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">

      <div className="max-w-6xl mx-auto">

        {/* Header */}

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            My Tracker
          </h1>

          <p className="text-gray-500 mt-2">
            Track your daily activities and achieve your goals.
          </p>
        </div>

        {/* Summary Cards */}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-6">

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <p className="text-gray-500">Total Tasks</p>
            <h2 className="text-4xl font-bold text-blue-600 mt-2">
              {totalTasks}
            </h2>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <p className="text-gray-500">Completed</p>
            <h2 className="text-4xl font-bold text-green-600 mt-2">
              {completedTasks}
            </h2>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <p className="text-gray-500">Pending</p>
            <h2 className="text-4xl font-bold text-orange-500 mt-2">
              {pendingTasks}
            </h2>
          </div>

        </div>

        {/* Progress Section */}

        <div className="bg-white p-6 rounded-xl shadow-sm mb-6">

          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-gray-800">
              Daily Progress
            </h2>

            <span className="font-bold text-blue-600">
              {progress}%
            </span>
          </div>

          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-blue-600 h-3 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>

          <p className="text-sm text-gray-500 mt-3">
            {completedTasks} of {totalTasks} tasks completed
          </p>

        </div>

        {/* Task Section */}

        <div className="bg-white p-6 rounded-xl shadow-sm">

          <h2 className="text-xl font-semibold text-gray-800 mb-5">
            Today's Activities
          </h2>

          {/* Add Task Form */}

          <form
            onSubmit={addTask}
            className="flex flex-col sm:flex-row gap-3 mb-6"
          >

            <input
              type="text"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              placeholder="Enter a new task"
              className="flex-1 border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-200"
            />

            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition"
            >
              + Add Task
            </button>

          </form>

          {/* Task List */}

          <div className="space-y-3">

            {tasks.length === 0 && (
              <p className="text-center text-gray-500 py-6">
                No tasks available. Add a new task.
              </p>
            )}

            {tasks.map((task) => (

              <div
                key={task.id}
                className="flex flex-wrap items-center justify-between gap-3 border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition"
              >

                <div className="flex items-center gap-3">

                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleTask(task.id)}
                    aria-label={`Complete ${task.title}`}
                    className="w-5 h-5 accent-blue-600 cursor-pointer"
                  />

                  <span
                    className={`font-medium ${
                      task.completed
                        ? "line-through text-gray-400"
                        : "text-gray-800"
                    }`}
                  >
                    {task.title}
                  </span>

                </div>

                <div className="flex items-center gap-3">

                  <span className="bg-blue-50 text-blue-600 text-xs px-3 py-1 rounded-full">
                    {task.category}
                  </span>

                  <span
                    className={`text-xs px-3 py-1 rounded-full ${
                      task.completed
                        ? "bg-green-100 text-green-700"
                        : "bg-orange-100 text-orange-700"
                    }`}
                  >
                    {task.completed ? "Completed" : "Pending"}
                  </span>

                  <button
                    onClick={() => deleteTask(task.id)}
                    className="text-red-500 hover:text-red-700 text-sm font-medium"
                  >
                    Delete
                  </button>

                </div>

              </div>

            ))}

          </div>

        </div>

      </div>

    </div>
  );
};

export default MyTracker;
