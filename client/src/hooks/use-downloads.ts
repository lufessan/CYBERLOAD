import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl, type CreateDownloadInput } from "@shared/routes";

// ============================================
// DOWNLOADS HOOKS
// ============================================

// GET /api/downloads — List all downloads
export function useDownloads() {
  return useQuery({
    queryKey: [api.downloads.list.path],
    queryFn: async () => {
      const res = await fetch(api.downloads.list.path);
      if (!res.ok) throw new Error("Failed to fetch downloads");
      return api.downloads.list.responses[200].parse(await res.json());
    },
    // Poll frequently for active downloads progress
    refetchInterval: 2000, 
  });
}

// GET /api/downloads/:id — Get single download details
export function useDownload(id: number) {
  return useQuery({
    queryKey: [api.downloads.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.downloads.get.path, { id });
      const res = await fetch(url);
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch download");
      return api.downloads.get.responses[200].parse(await res.json());
    },
    refetchInterval: (query) => {
      const data = query.state.data;
      // Stop polling if completed or failed
      if (data && (data.status === 'completed' || data.status === 'failed')) {
        return false;
      }
      return 1000;
    },
  });
}

// POST /api/downloads — Create new download
export function useCreateDownload() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: CreateDownloadInput) => {
      const validated = api.downloads.create.input.parse(data);
      const res = await fetch(api.downloads.create.path, {
        method: api.downloads.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
      });
      
      if (!res.ok) {
        if (res.status === 400) {
          const error = api.downloads.create.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Failed to start download");
      }
      return api.downloads.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.downloads.list.path] });
    },
  });
}
