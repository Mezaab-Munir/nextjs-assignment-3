"use client";

import { useState } from "react";
import Link from "next/link";

export interface Task {
  id: string;
  title: string;
  status: string;
  details: string;
}

export default function TaskBoard({ initialTasks }: { initialTasks: Task[] }) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState("all");

  function addTask(e: React.FormEvent) {
    e.preventDefault();
    const title = input.trim();
    if (!title) return;
    setTasks((prev) => [
      ...prev,
      { id: String(Date.now()), title, status: "pending", details: "Added interactively in browser." },
    ]);
    setInput("");
  }

  function toggleStatus(id: string) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, status: task.status === "done" ? "pending" : "done" }
          : task
      )
    );
  }

  const visible = tasks.filter(
    (task) => filter === "all" || task.status === filter
  );

  return (
    <div className="space-y-5">
      <form onSubmit={addTask} className="flex gap-2">
        <input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Add a new task..."
          className="flex-1 rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm"
        />
        <button type="submit" className="rounded-lg bg-stone-900 px-4 py-2 text-sm text-white">
          Add
        </button>
      </form>

      <div className="flex gap-2 text-sm">
        {["all", "pending", "done"].map((mode) => (
          <button
            key={mode}
            type="button"
            onClick={() => setFilter(mode)}
            className={`rounded-md border px-3 py-1 capitalize ${
              filter === mode ? "bg-stone-900 text-white" : "bg-white text-stone-700"
            }`}
          >
            {mode}
          </button>
        ))}
      </div>

      <ul className="space-y-2">
        {visible.map((task) => (
          <li
            key={task.id}
            className="flex items-center justify-between rounded-lg border border-stone-200 bg-white px-4 py-3 text-sm"
          >
            <button
              type="button"
              onClick={() => toggleStatus(task.id)}
              className="flex items-center gap-3 text-left"
            >
              <span className="font-mono">{task.status === "done" ? "[x]" : "[ ]"}</span>
              <span className={task.status === "done" ? "text-stone-400 line-through" : ""}>
                {task.title}
              </span>
            </button>
            <Link href={`/tasks/${task.id}`} className="text-xs text-stone-600 underline">
              Details
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
