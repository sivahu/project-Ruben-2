import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { getDb, schema } from "@/lib/db";

const onboardingSchema = z.object({
  companySize: z.string().min(1).max(60),
  industry: z.string().min(1).max(120),
  retentionDays: z.number().int().min(30).max(3650),
  provider: z.enum(["gmail", "microsoft365"]),
  sharedInbox: z.string().email().max(254),
});

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.workspaceId) {
    return NextResponse.json({ error: "Not authenticated." }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = onboardingSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please complete all onboarding fields." },
      { status: 400 }
    );
  }

  const { companySize, industry, retentionDays, provider, sharedInbox } =
    parsed.data;
  const workspaceId = session.user.workspaceId;

  try {
    const db = getDb();

    await db
      .update(schema.workspaces)
      .set({
        companySize,
        industry,
        retentionDays,
        onboardedAt: new Date(),
      })
      .where(eq(schema.workspaces.id, workspaceId));

    // Mailbox connection starts in "pending" until the OAuth flow (Phase 2)
    // completes; this records intent so onboarding can hand off cleanly.
    await db.insert(schema.mailboxConnections).values({
      workspaceId,
      provider,
      emailAddress: sharedInbox.trim().toLowerCase(),
      status: "pending",
    });

    await db.insert(schema.activityEvents).values({
      workspaceId,
      actorType: "user",
      actorId: session.user.id,
      action: "workspace.onboarded",
      entityType: "workspace",
      entityId: workspaceId,
      payload: { provider, sharedInbox },
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Onboarding failed:", error);
    return NextResponse.json(
      { error: "Could not save onboarding. Please try again." },
      { status: 500 }
    );
  }
}
