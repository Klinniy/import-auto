import { recordQrClick } from "@/lib/qr-clicks.mjs";
import placements from "@/lib/qr-placements.json";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Context = { params: Promise<{ placement: string }> };
const noStore = { "Cache-Control": "no-store" };

async function redirectForPlacement({ params }: Context, count: boolean) {
  const { placement: id } = await params;
  const placement = placements.find((item) => item.id === id);
  if (!placement) return new Response(null, { status: 404, headers: noStore });

  if (count) {
    try {
      await recordQrClick(placement.id);
    } catch (error) {
      console.error("Could not record QR click", placement.id, error);
    }
  }

  const destination = new URL(placement.destination, "https://mosaicauto.ru");
  destination.searchParams.set("utm_source", "car_qr");
  destination.searchParams.set("utm_medium", "offline");
  destination.searchParams.set("utm_campaign", "mosaic_auto_wrap");
  destination.searchParams.set("utm_content", placement.content);

  return new Response(null, {
    status: 302,
    headers: { ...noStore, Location: destination.href },
  });
}

export function GET(request: Request, context: Context) {
  const purpose = request.headers.get("sec-purpose") ?? request.headers.get("purpose");
  return redirectForPlacement(context, !purpose?.includes("prefetch"));
}

export function HEAD(_request: Request, context: Context) {
  return redirectForPlacement(context, false);
}
