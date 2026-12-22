// Site paths go through import.meta.env.BASE_URL: the build works in a subfolder, `npm run build -- --base /<repo>/`.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "astro/config";

// Astro keeps some source photos next to their resized copies. Files that no page, style or script names are removed.
const pruneAssets = {
  name: "prune-unused-assets",
  hooks: {
    "astro:build:done": ({ dir, logger }) => {
      const root = fileURLToPath(dir), assets = path.join(root, "_astro");
      if (!fs.existsSync(assets)) return;
      const text = [root, assets].flatMap((d) => fs.readdirSync(d).filter((f) => /\.(html|css|js)$/.test(f)).map((f) => fs.readFileSync(path.join(d, f), "utf8"))).join("\n");
      const unused = fs.readdirSync(assets).filter((f) => /\.(webp|jpg|png|svg)$/.test(f) && !text.includes(f));
      unused.forEach((f) => fs.rmSync(path.join(assets, f)));
      logger.info(`removed ${unused.length} unused images`);
    },
  },
};

export default defineConfig({
  build: { inlineStylesheets: "auto" },
  compressHTML: true,
  integrations: [pruneAssets],
});
