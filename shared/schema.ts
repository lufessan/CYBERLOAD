import { pgTable, text, serial, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const downloads = pgTable("downloads", {
  id: serial("id").primaryKey(),
  url: text("url").notNull(),
  title: text("title"),
  status: text("status").$type<"pending" | "downloading" | "completed" | "failed">().default("pending").notNull(),
  progress: integer("progress").default(0),
  filePath: text("file_path"),
  format: text("format"),
  error: text("error"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertDownloadSchema = createInsertSchema(downloads).omit({ 
  id: true, 
  status: true, 
  progress: true, 
  filePath: true, 
  createdAt: true,
  error: true 
});

export type Download = typeof downloads.$inferSelect;
export type InsertDownload = z.infer<typeof insertDownloadSchema>;

export type CreateDownloadRequest = InsertDownload;
export type DownloadResponse = Download;
