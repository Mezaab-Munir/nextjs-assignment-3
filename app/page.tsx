"use client";

import { useState } from "react";

interface Task {
  id: number;
  title: string;
  done: boolean;
}

const INITIAL_TASKS: Task[] = [
  { id: 1, title: "Create Next.js app with App Router", done: true },
  { id: 2, title: "Run npm run build to check for errors", done: true },
  { id: 3, title: "Push code to GitHub", done: false },
  { id: 4, title: "Deploy on Vercel", done: false },
];

export default function HomePage() {
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [input, setInput] = useState("");

  function handleAddTask(e: React.FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;

    const newTask: Task = {
      id: Date.now(),
      title: text,
      done: false,
    };

    setTasks((prev) => [...prev, newTask]);
    setInput("");
  }

  function toggleTask(id: number) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  }

  return (
    <main className="min-h-screen bg-stone-50 px-6 py-12 text-stone-900">
      <div className="mx-auto max-w-xl rounded-xl border border-stone-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold">Assignment 3: Task Tracker</h1>
        <p className="mt-1 text-sm text-stone-600">
          Built with Next.js (App Router) and deployed on Vercel.
        </p>

        <form onSubmit={handleAddTask} className="mt-6 flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Write a new task..."
            className="flex-1 rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-stone-500 focus:outline-none"
          />
          <button
            type="submit"
            className="rounded-lg bg-stone-900 px-4 py-2 text-sm font-medium text-white hover:bg-stone-700"
          >
            Add
          </button>
        </form>

        <ul className="mt-6 space-y-2">
          {tasks.map((task) => (
            <li key={task.id}>
              <button
                type="button"
                onClick={() => toggleTask(task.id)}
                className="flex w-full items-center gap-3 rounded-lg border border-stone-200 px-3 py-2 text-left text-sm hover:bg-stone-50"
              >
                <span className="font-mono text-stone-600">
                  {task.done ? "[x]" : "[ ]"}
                </span>
                <span
                  className={task.done ? "text-stone-400 line-through" : ""}
                >
                  {task.title}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}