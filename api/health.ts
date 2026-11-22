import { setCorsHeaders } from "./_supabase";

interface ServerlessRequest {
  method?: string;
  headers?: Record<string, string | string[] | undefined>;
}

interface ServerlessResponse {
  setHeader?: (key: string, value: string) => void;
  status: (code: number) => { json: (data: unknown) => void };
}

export default async function handler(req: ServerlessRequest, res: ServerlessResponse) {
  setCorsHeaders(req, res);

  if (req.method === "OPTIONS") {
    return res.status(200).json({ status: "ok" });
  }

  if (req.method && req.method !== "GET") {
    return res.status(405).json({ status: "error", message: "Method Not Allowed" });
  }

  return res.status(200).json({
    status: "healthy",
    timestamp: new Date().toISOString(),
  });
}
