import { readFile } from "node:fs/promises";
import { countQrClicks } from "../lib/qr-clicks.mjs";

const placements = JSON.parse(await readFile(new URL("../lib/qr-placements.json", import.meta.url), "utf8"));
const rows = await Promise.all(placements.map(async ({ id, label }) => ({
  Размещение: label,
  Ссылка: `https://mosaicauto.ru/q/${id}`,
  Переходы: await countQrClicks(id),
})));

console.table(rows);
