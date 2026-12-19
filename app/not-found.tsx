import Link from "next/link";

export default function NotFound() {
  return (
    <div className="space-y-3 py-10 text-center">
      <h1 className="text-3xl font-bold">404 - Page Not Found</h1>
      <p className="text-sm text-stone-600">That page or task does not exist.</p>
      <Link href="/" className="inline-block rounded-lg bg-stone-900 px-4 py-2 text-sm text-white">
        Go Home
      </Link>
    </div>
  );
}
