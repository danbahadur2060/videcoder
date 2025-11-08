import { db } from "@/config/db";
import { chatTable, frameTable, projectsTable } from "@/config/schema";
import { currentUser } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { projectId, frameId, message } = body || {};

    if (!projectId || !frameId || !Array.isArray(message)) {
      return NextResponse.json(
        { error: "projectId, frameId and message[] are required" },
        { status: 400 }
      );
    }

    const user = await currentUser();
    const email = user?.primaryEmailAddress?.emailAddress || null;
    if (!email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await db.insert(projectsTable).values({
      projectId,
      createdBy: email,
    });

    await db.insert(frameTable).values({
      frameId,
      projectId,
    });

    await db.insert(chatTable).values({
      frameId,
      chartMessage: message,
      createdBy: email,
    });

    return NextResponse.json({ projectId, frameId, message }, { status: 201 });
  } catch (err) {
    console.error("Error creating project:", err);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
