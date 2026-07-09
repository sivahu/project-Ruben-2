import {
  boolean,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

// ---------- enums ----------

export const mailboxProviderEnum = pgEnum("mailbox_provider", [
  "gmail",
  "microsoft365",
]);

export const mailboxStatusEnum = pgEnum("mailbox_status", [
  "pending",
  "connected",
  "error",
  "disconnected",
]);

export const draftStatusEnum = pgEnum("draft_status", [
  "generated",
  "edited",
  "approved",
  "rejected",
  "sent",
]);

export const escalationStatusEnum = pgEnum("escalation_status", [
  "open",
  "in_progress",
  "resolved",
]);

export const riskLevelEnum = pgEnum("risk_level", [
  "low",
  "medium",
  "high",
]);

export const subscriptionPlanEnum = pgEnum("subscription_plan", [
  "trial",
  "starter",
  "team",
  "business",
]);

// ---------- core tenant model ----------

export const workspaces = pgTable("workspace", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  companySize: text("company_size"),
  industry: text("industry"),
  dataRegion: text("data_region").notNull().default("eu-central"),
  retentionDays: integer("retention_days").notNull().default(365),
  onboardedAt: timestamp("onboarded_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const users = pgTable("user", {
  id: uuid("id").defaultRandom().primaryKey(),
  workspaceId: uuid("workspace_id")
    .notNull()
    .references(() => workspaces.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  role: text("role").notNull().default("owner"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

// ---------- mailboxes + messages ----------

export const mailboxConnections = pgTable("mailbox_connection", {
  id: uuid("id").defaultRandom().primaryKey(),
  workspaceId: uuid("workspace_id")
    .notNull()
    .references(() => workspaces.id, { onDelete: "cascade" }),
  provider: mailboxProviderEnum("provider").notNull(),
  emailAddress: text("email_address").notNull(),
  status: mailboxStatusEnum("status").notNull().default("pending"),
  // OAuth tokens are stored encrypted at rest; never exposed to the client.
  encryptedCredentials: text("encrypted_credentials"),
  lastSyncedAt: timestamp("last_synced_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const emailThreads = pgTable("email_thread", {
  id: uuid("id").defaultRandom().primaryKey(),
  workspaceId: uuid("workspace_id")
    .notNull()
    .references(() => workspaces.id, { onDelete: "cascade" }),
  mailboxConnectionId: uuid("mailbox_connection_id")
    .notNull()
    .references(() => mailboxConnections.id, { onDelete: "cascade" }),
  externalThreadId: text("external_thread_id").notNull(),
  subject: text("subject").notNull(),
  participants: jsonb("participants").$type<string[]>().notNull().default([]),
  lastMessageAt: timestamp("last_message_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const emailMessages = pgTable("email_message", {
  id: uuid("id").defaultRandom().primaryKey(),
  threadId: uuid("thread_id")
    .notNull()
    .references(() => emailThreads.id, { onDelete: "cascade" }),
  externalMessageId: text("external_message_id").notNull(),
  direction: text("direction").notNull(), // inbound | outbound
  fromAddress: text("from_address").notNull(),
  toAddresses: jsonb("to_addresses").$type<string[]>().notNull().default([]),
  bodyText: text("body_text").notNull(),
  receivedAt: timestamp("received_at", { withTimezone: true }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

// ---------- AI pipeline ----------

export const classificationResults = pgTable("classification_result", {
  id: uuid("id").defaultRandom().primaryKey(),
  messageId: uuid("message_id")
    .notNull()
    .references(() => emailMessages.id, { onDelete: "cascade" }),
  intent: text("intent").notNull(),
  urgency: text("urgency").notNull(),
  risk: riskLevelEnum("risk").notNull(),
  category: text("category").notNull(),
  confidence: integer("confidence").notNull(), // 0-100
  modelVersion: text("model_version").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const drafts = pgTable("draft", {
  id: uuid("id").defaultRandom().primaryKey(),
  messageId: uuid("message_id")
    .notNull()
    .references(() => emailMessages.id, { onDelete: "cascade" }),
  version: integer("version").notNull().default(1),
  bodyText: text("body_text").notNull(),
  confidence: integer("confidence").notNull(),
  rationale: text("rationale"),
  citedKnowledgeIds: jsonb("cited_knowledge_ids")
    .$type<string[]>()
    .notNull()
    .default([]),
  status: draftStatusEnum("status").notNull().default("generated"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const draftFeedback = pgTable("draft_feedback", {
  id: uuid("id").defaultRandom().primaryKey(),
  draftId: uuid("draft_id")
    .notNull()
    .references(() => drafts.id, { onDelete: "cascade" }),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  action: text("action").notNull(), // approve | reject | edit | regenerate
  editedBody: text("edited_body"),
  note: text("note"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

// ---------- knowledge + playbooks + escalations ----------

export const knowledgeItems = pgTable("knowledge_item", {
  id: uuid("id").defaultRandom().primaryKey(),
  workspaceId: uuid("workspace_id")
    .notNull()
    .references(() => workspaces.id, { onDelete: "cascade" }),
  type: text("type").notNull(), // faq | document
  title: text("title").notNull(),
  content: text("content"),
  sourceFileName: text("source_file_name"),
  tags: jsonb("tags").$type<string[]>().notNull().default([]),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const playbooks = pgTable("playbook", {
  id: uuid("id").defaultRandom().primaryKey(),
  workspaceId: uuid("workspace_id")
    .notNull()
    .references(() => workspaces.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  triggerCategory: text("trigger_category").notNull(),
  responseStrategy: text("response_strategy").notNull(),
  rules: jsonb("rules").$type<Record<string, unknown>>().notNull().default({}),
  enabled: boolean("enabled").notNull().default(true),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const escalationCases = pgTable("escalation_case", {
  id: uuid("id").defaultRandom().primaryKey(),
  workspaceId: uuid("workspace_id")
    .notNull()
    .references(() => workspaces.id, { onDelete: "cascade" }),
  messageId: uuid("message_id")
    .notNull()
    .references(() => emailMessages.id, { onDelete: "cascade" }),
  reason: text("reason").notNull(),
  status: escalationStatusEnum("status").notNull().default("open"),
  assignedUserId: uuid("assigned_user_id").references(() => users.id),
  resolvedAt: timestamp("resolved_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

// ---------- audit + billing ----------

// Append-only: no update/delete paths exist in the application layer.
export const activityEvents = pgTable("activity_event", {
  id: uuid("id").defaultRandom().primaryKey(),
  workspaceId: uuid("workspace_id")
    .notNull()
    .references(() => workspaces.id, { onDelete: "cascade" }),
  actorType: text("actor_type").notNull(), // user | ai | system
  actorId: text("actor_id"),
  action: text("action").notNull(),
  entityType: text("entity_type").notNull(),
  entityId: text("entity_id"),
  payload: jsonb("payload").$type<Record<string, unknown>>(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const subscriptions = pgTable("subscription", {
  id: uuid("id").defaultRandom().primaryKey(),
  workspaceId: uuid("workspace_id")
    .notNull()
    .references(() => workspaces.id, { onDelete: "cascade" })
    .unique(),
  plan: subscriptionPlanEnum("plan").notNull().default("trial"),
  stripeCustomerId: text("stripe_customer_id"),
  stripeSubscriptionId: text("stripe_subscription_id"),
  currentPeriodEnd: timestamp("current_period_end", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});
