import { db } from "@/config/db";
import { chatTable, frameTable } from "@/config/schema";
import { eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const frameId = searchParams.get("frameId");
    const projectId = searchParams.get("projectId");

    if (!frameId || !projectId) {
      return NextResponse.json(
        { error: "frameId and projectId are required" },
        { status: 400 }
      );
    }

    const frameResult = await db
      .select()
      .from(frameTable)
      .where(eq(frameTable.frameId, frameId));

    const chatResult = await db
      .select()
      .from(chatTable)
      .where(eq(chatTable.frameId, frameId));

    const chatMessages = chatResult.length
      ? chatResult.flatMap((r: any) => r.chartMessage ?? [])
      : [];

    const finalResult = {
      ...(frameResult[0] || { frameId, projectId, designCode: null }),
      chatMessages,
    };

    return NextResponse.json(finalResult, { status: 200 });
  } catch (err) {
    console.error("Error fetching frame:", err);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
