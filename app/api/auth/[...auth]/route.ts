import { handlers } from "@/app/lib/auth";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

type RouteHandler = (req: NextRequest) => Promise<Response> | Response;

function safeHandler(fn?: RouteHandler): RouteHandler {
  if (typeof fn === "function") return fn;
  return async () =>
    NextResponse.json({ error: "Method not allowed" }, { status: 405 });
}

// Re-export whichever handlers the SDK provides
export const GET = safeHandler((handlers as any).GET);
export const POST = safeHandler((handlers as any).POST);
export const PUT = safeHandler((handlers as any).PUT);
export const DELETE = safeHandler((handlers as any).DELETE);
