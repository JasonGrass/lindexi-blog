import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import type { Font } from "satori";

const require = createRequire(import.meta.url);
let fonts: Promise<Font[]> | undefined;

export default function loadOgFonts(): Promise<Font[]> {
  // Build all share images with the same Chinese fonts, without per-post downloads.
  return (fonts ??= Promise.all([
    loadFont(400, "400Regular/NotoSansSC_400Regular.ttf"),
    loadFont(700, "700Bold/NotoSansSC_700Bold.ttf"),
  ]));
}

async function loadFont(weight: Font["weight"], file: string): Promise<Font> {
  const data = await readFile(
    require.resolve(`@expo-google-fonts/noto-sans-sc/${file}`)
  );
  return { name: "Noto Sans SC", weight, style: "normal", data };
}
