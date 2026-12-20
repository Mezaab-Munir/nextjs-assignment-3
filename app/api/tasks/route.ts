import { NextResponse } from "next/server";
import tasks from "@/data/tasks.json";

type NewTask = {
  title: string;
  details?: string;
};

function isNewTask(value: unknown): value is NewTask {
  if (!value || typeof value !== "object") return false;
  const body = value as Record<string, unknown>;
  return (
    typeof body.title === "string" &&
    body.title.trim().length >= 1 &&
    body.title.trim().length <= 120 &&
    (body.details === undefined ||
      (typeof body.details === "string" && body.details.length <= 1000))
  );
}

export async function GET() {
  return NextResponse.json(
    { count: tasks.length, tasks },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }

  if (!isNewTask(body)) {
    return NextResponse.json(
      { error: "title is required and must be 1–120 characters; details may be up to 1000 characters." },
      { status: 400 }
    );
  }

  const task = {
    id: crypto.randomUUID(),
    title: body.title.trim(),
    status: "pending",
    details: body.details?.trim() || "Added through the API.",
  };

  return NextResponse.json({ task }, { status: 201 });
}
