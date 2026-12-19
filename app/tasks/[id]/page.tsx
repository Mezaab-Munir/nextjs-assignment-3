import Link from "next/link";
import { notFound } from "next/navigation";
import tasks from "@/data/tasks.json";

export function generateStaticParams() {
  return tasks.map((task) => ({ id: task.id }));
}

export default async function TaskDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const task = tasks.find((item) => item.id === id);

  if (!task) notFound();

  return (
    <div className="space-y-3 rounded-xl border border-stone-200 bg-white p-6">
      <p className="text-xs uppercase text-stone-500">Task #{task.id}</p>
      <h1 className="text-xl font-bold">{task.title}</h1>
      <p className="text-sm text-stone-700">{task.details}</p>
      <p className="text-sm">Status: <strong>{task.status}</strong></p>
      <Link href="/tasks" className="inline-block pt-2 text-sm underline">
        &larr; Back to Tasks
      </Link>
    </div>
  );
}
