"use server";

import { logger } from "@/lib/pino";

export async function GET() {
  logger.error("Test zápisu z Next.js");
  return Response.json({ ok: true });
}
