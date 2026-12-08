import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

function memoriesPlugin({ dir = "public/phutu", base = "/phutu/" } = {}) {
  const abs = path.resolve(process.cwd(), dir);
  const id = "virtual:memories";
  const rid = "\0" + id;
  const exts = /\.(mp4|webm|mov|m4v|jpe?g|png|webp|gif|avif)$/i;
  const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: "base" });

  const list = () =>
    fs.existsSync(abs)
      ? fs
          .readdirSync(abs)
          .filter((f) => exts.test(f))
          .sort(collator.compare)
          .map((f) => ({ name: f, src: base + encodeURIComponent(f) }))
      : [];

  return {
    name: "memories-list",
    resolveId: (i) => (i === id ? rid : null),
    load: (i) => (i === rid ? `export default ${JSON.stringify(list())};` : null),
    configureServer(server) {
      server.watcher.add(abs);
      const onChange = (file) => {
        if (!path.resolve(file).startsWith(abs)) return;
        const mod = server.moduleGraph.getModuleById(rid);
        if (mod) server.moduleGraph.invalidateModule(mod);
        server.ws.send({ type: "full-reload" });
      };
      server.watcher.on("add", onChange);
      server.watcher.on("unlink", onChange);
    },
  };
}

// In plain `npm run dev`, /api isn't served by Vite.
// Use `npm run dev:full` (vercel dev) to run the frontend + API together.
export default defineConfig({
  plugins: [react(), memoriesPlugin()],
});