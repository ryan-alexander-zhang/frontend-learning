// Simple health check endpoint for monitoring.
export function GET() {
  return Response.json({ status: "ok", timestamp: new Date().toISOString() });
}
