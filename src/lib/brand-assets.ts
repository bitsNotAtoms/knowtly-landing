import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Use the supplied logo as-is. Image containers crop its transparent padding.
export const brandLogo = readFile(join(process.cwd(), "public/assets/logoX1024.png"))
  .then((buffer) => `data:image/png;base64,${buffer.toString("base64")}`);

export const brandFonts = Promise.all([
  readFile(join(process.cwd(), "src/ui/fonts/Inter-Regular.ttf")),
  readFile(join(process.cwd(), "src/ui/fonts/Inter-Bold.ttf")),
]).then(([regular, bold]) => [
  { name: "Inter", data: Uint8Array.from(regular).buffer, weight: 400 as const, style: "normal" as const },
  { name: "Inter", data: Uint8Array.from(bold).buffer, weight: 700 as const, style: "normal" as const },
]);
