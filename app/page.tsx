import Link from "next/link";

export default function HomePage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Welcome to Task Tracker</h1>
      <p className="text-sm text-stone-600">
        CSC337 Assignment 3 app built with Next.js App Router and TypeScript.
      </p>
      <p className="rounded-lg border border-stone-200 bg-white px-4 py-2 text-sm">
        Environment settings are kept on the server and are not sent to the browser.
      </p>
      <div className="flex gap-3 pt-2">
        <Link href="/tasks" className="rounded-lg bg-stone-900 px-4 py-2 text-sm text-white">
          Open Tasks
        </Link>
        <Link href="/api/tasks" className="rounded-lg border border-stone-300 bg-white px-4 py-2 text-sm">
          View API JSON
        </Link>
      </div>
    </div>
  );
}
