import { pgTable, text, serial, timestamp, boolean, integer, varchar, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const usersTable = pgTable("users", {
  id: varchar("id", { length: 64 }).primaryKey(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  plan: text("plan").notNull().default("free"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const userSettingsTable = pgTable("user_settings", {
  userId: varchar("user_id", { length: 64 }).primaryKey().references(() => usersTable.id, { onDelete: "cascade" }),
  theme: text("theme").notNull().default("dark"),
  notifications: boolean("notifications").notNull().default(true),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const sitesTable = pgTable("sites", {
  id: varchar("id", { length: 64 }).primaryKey(),
  userId: varchar("user_id", { length: 64 }).notNull().references(() => usersTable.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  subdomain: text("subdomain").notNull(),
  businessType: text("business_type").notNull(),
  status: text("status").notNull().default("DRAFT"),
  publishedUrl: text("published_url"),
  globalStyles: text("global_styles").notNull().default("{}"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const blocksTable = pgTable("blocks", {
  id: varchar("id", { length: 64 }).primaryKey(),
  siteId: varchar("site_id", { length: 64 }).notNull().references(() => sitesTable.id, { onDelete: "cascade" }),
  type: text("type").notNull(),
  position: integer("position").notNull().default(0),
  content: text("content").notNull().default("{}"),
  styles: text("styles").notNull().default("{}"),
  visible: boolean("visible").notNull().default(true),
  width: integer("width").notNull().default(100),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const siteAnalyticsTable = pgTable("site_analytics", {
  id: serial("id").primaryKey(),
  siteId: varchar("site_id", { length: 64 }).notNull().references(() => sitesTable.id, { onDelete: "cascade" }),
  date: text("date").notNull(),
  views: integer("views").notNull().default(0),
  clicks: integer("clicks").notNull().default(0),
  uniqueVisitors: integer("unique_visitors").notNull().default(0),
  newRegistrations: integer("new_registrations").notNull().default(0),
  avgSessionSec: integer("avg_session_sec").notNull().default(0),
});

export type User = typeof usersTable.$inferSelect;
export type Site = typeof sitesTable.$inferSelect;
export type Block = typeof blocksTable.$inferSelect;
export type UserSettings = typeof userSettingsTable.$inferSelect;
