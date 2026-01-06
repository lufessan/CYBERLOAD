import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { spawn } from "child_process";
import path from "path";
import fs from "fs";

// Ensure downloads directory exists
const DOWNLOADS_DIR = path.join(process.cwd(), "client", "public", "downloads");
if (!fs.existsSync(DOWNLOADS_DIR)) {
  fs.mkdirSync(DOWNLOADS_DIR, { recursive: true });
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get(api.downloads.list.path, async (req, res) => {
    const items = await storage.getDownloads();
    // Sort by id descending (newest first)
    res.json(items.sort((a, b) => b.id - a.id));
  });

  app.get(api.downloads.get.path, async (req, res) => {
    const item = await storage.getDownload(Number(req.params.id));
    if (!item) {
      return res.status(404).json({ message: "Download not found" });
    }
    res.json(item);
  });

  app.post(api.downloads.create.path, async (req, res) => {
    try {
      const input = api.downloads.create.input.parse(req.body);
      const download = await storage.createDownload(input);
      
      // Start download in background
      startDownload(download.id, download.url);

      res.status(201).json(download);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  return httpServer;
}

async function startDownload(id: number, url: string) {
  try {
    await storage.updateDownload(id, { status: "downloading", progress: 0 });

    // Output template: downloads/video_%(id)s.%(ext)s
    const outputTemplate = path.join(DOWNLOADS_DIR, `video_${id}.%(ext)s`);

    // Common args for compatibility
    // Using generic options to try to handle most sites
    const ytDlp = spawn("yt-dlp", [
      "-o", outputTemplate,
      "--no-playlist",
      "--newline",
      "--progress",
      "--referer", url,
      "--add-header", "Referer:https://sd4u.net/",
      "--add-header", "Origin:https://sd4u.net/",
      "--user-agent", "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      "--cookies-from-browser", "chrome", // Try to use browser cookies if available
      "--geo-bypass",
      url
    ]);

    let lastProgressUpdate = Date.now();
    let filename: string | undefined;

    ytDlp.stdout.on("data", (data) => {
      const text = data.toString();
      
      // Try to parse filename
      if (!filename) {
        // [Merger] Merging formats into "..."
        // [Destination] ...
        const mergeMatch = text.match(/Merging formats into "(.*)"/);
        const destMatch = text.match(/Destination: (.*)/);
        const fileLine = mergeMatch || destMatch;
        if (fileLine) {
          const fullPath = fileLine[1];
          filename = path.basename(fullPath);
          storage.updateDownload(id, { filePath: `/downloads/${filename}` });
        }
      }

      // Try to parse progress
      // [download]  45.0% of 10.00MiB at 2.00MiB/s ETA 00:05
      const progressMatch = text.match(/(\d+\.\d+)%/);
      if (progressMatch) {
        const percent = parseFloat(progressMatch[1]);
        // Update DB only every second to avoid flooding
        if (Date.now() - lastProgressUpdate > 1000) {
          storage.updateDownload(id, { progress: Math.round(percent) });
          lastProgressUpdate = Date.now();
        }
      }
    });

    ytDlp.stderr.on("data", (data) => {
      console.error(`yt-dlp stderr [${id}]: ${data}`);
    });

    ytDlp.on("close", async (code) => {
      if (code === 0) {
        // Double check filename if we missed it in stdout
        if (!filename) {
           // Fallback: list files matching pattern
           const files = fs.readdirSync(DOWNLOADS_DIR);
           const match = files.find(f => f.startsWith(`video_${id}.`));
           if (match) {
             filename = match;
             await storage.updateDownload(id, { filePath: `/downloads/${match}` });
           }
        }
        
        await storage.updateDownload(id, { 
          status: "completed", 
          progress: 100,
          // format: ... could parse this too
        });
      } else {
        await storage.updateDownload(id, { 
          status: "failed", 
          error: `Process exited with code ${code}` 
        });
      }
    });

    ytDlp.on("error", async (err) => {
      await storage.updateDownload(id, { 
        status: "failed", 
        error: err.message 
      });
    });

  } catch (error) {
    await storage.updateDownload(id, { 
      status: "failed", 
      error: error instanceof Error ? error.message : "Unknown error" 
    });
  }
}
