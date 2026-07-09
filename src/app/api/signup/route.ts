import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { getDb, schema } from "@/lib/db";

const signupSchema = z.object({
  name: z.string().min(1).max(120),
  company: z.string().min(1).max(160),
  email: z.string().email().max(254),
  password: z.string().min(8).max(200),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = signupSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please fill in all fields. Password must be at least 8 characters." },
      { status: 400 }
    );
  }

  const { name, company, email, password } = parsed.data;
  const normalizedEmail = email.trim().toLowerCase();

  try {
    const db = getDb();

    const [existing] = await db
      .select({ id: schema.users.id })
      .from(schema.users)
      .where(eq(schema.users.email, normalizedEmail))
      .limit(1);
    if (existing) {
      return NextResponse.json(
        { error: "An account with this email already exists." },
        { status: 409 }
      );
    }

    const passwordHash = await bcrypt.hash(password, 12);

    const [workspace] = await db
      .insert(schema.workspaces)
      .values({ name: company })
      .returning();

    const [user] = await db
      .insert(schema.users)
      .values({
        workspaceId: workspace.id,
        name,
        email: normalizedEmail,
        passwordHash,
        role: "owner",
      })
      .returning();

    await db.insert(schema.subscriptions).values({
      workspaceId: workspace.id,
      plan: "trial",
    });

    await db.insert(schema.activityEvents).values({
      workspaceId: workspace.id,
      actorType: "user",
      actorId: user.id,
      action: "workspace.created",
      entityType: "workspace",
      entityId: workspace.id,
      payload: { company },
    });

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error("Signup failed:", error);
    return NextResponse.json(
      { error: "Could not create your account. Please try again." },
      { status: 500 }
    );
  }
}
