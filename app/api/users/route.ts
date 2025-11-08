import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/config/db";
import { usersTable } from "@/config/schema";
import { currentUser } from "@clerk/nextjs/server";

export async function POST(req: NextRequest) {
  try {
    // 1️⃣ Get the currently logged-in user from Clerk
    const user = await currentUser();

    if (!user || !user.primaryEmailAddress?.emailAddress) {
      return NextResponse.json(
        { error: "User not authenticated or missing email" },
        { status: 401 }
      );
    }

    const email = user.primaryEmailAddress.emailAddress;

    // 2️⃣ Check if user already exists in the database
    const userResult = await db
      .select({
        id: usersTable.id,
        name: usersTable.name,
        email: usersTable.email,
        credits: usersTable.credits,
      })
      .from(usersTable)
      .where(eq(usersTable.email, email));

    // 3️⃣ If user doesn’t exist, create a new record
    if (userResult.length === 0) {
      const newUser = {
        name: user.fullName ?? "NA",
        email: email,
        credits: 4,
      };

      await db.insert(usersTable).values(newUser);
      return NextResponse.json({ user: newUser }, { status: 201 });
    }

    // 4️⃣ If user exists, return existing record
    return NextResponse.json({ user: userResult[0] }, { status: 200 });
  } catch (error) {
    console.error("Error in POST /api/user:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
