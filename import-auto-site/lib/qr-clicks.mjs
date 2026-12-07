import { appendFile, mkdir, readFile } from "node:fs/promises";
import { homedir } from "node:os";
import { join } from "node:path";

function directory() {
  return process.env.MOSAIC_QR_DIR || join(homedir(), ".mosaicauto", "qr");
}

function logPath(id) {
  return join(directory(), `${id}.log`);
}

export async function recordQrClick(id) {
  await mkdir(directory(), { recursive: true, mode: 0o700 });
  await appendFile(logPath(id), `${new Date().toISOString()}\n`, { mode: 0o600 });
}

export async function countQrClicks(id) {
  try {
    const log = await readFile(logPath(id), "utf8");
    return log.split("\n").filter(Boolean).length;
  } catch (error) {
    if (error?.code === "ENOENT") return 0;
    throw error;
  }
}
