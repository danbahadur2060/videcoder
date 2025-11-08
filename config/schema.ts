import { pgTable, text, timestamp, integer, jsonb, uuid } from "drizzle-orm/pg-core";

export const usersTable = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  credits: integer("credits").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
});

export const projectsTable = pgTable("projects", {
  id: uuid("id").defaultRandom().primaryKey(),
  projectId: text("projectId").notNull().unique(),
  createdBy: text("createdBy"),
  createdOn: timestamp("createdOn", { withTimezone: true }).defaultNow(),
});

export const frameTable = pgTable("frames", {
  id: uuid("id").defaultRandom().primaryKey(),
  frameId: text("frameId").notNull().unique(),
  projectId: text("projectId").notNull(),
  designCode: text("designCode"),
  createdOn: timestamp("createdOn", { withTimezone: true }).defaultNow(),
});

export const chatTable = pgTable("chat", {
  id: uuid("id").defaultRandom().primaryKey(),
  frameId: text("frameId").notNull(),
  chartMessage: jsonb("chartMessage").$type<Array<{ role: string; content: string }>>() .notNull(),
  createdBy: text("createdBy"),
  createdOn: timestamp("createdOn", { withTimezone: true }).defaultNow(),
});
