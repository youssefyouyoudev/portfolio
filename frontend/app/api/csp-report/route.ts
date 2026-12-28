// Reports can contain full URLs. Only controlled browser tests retain directive counts.
export function POST() {
  return new Response(null, { status: 204, headers: { "Cache-Control": "no-store" } });
}
