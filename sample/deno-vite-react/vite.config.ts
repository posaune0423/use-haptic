import { defineConfig, type PluginOption } from "vite";
import deno from "@deno/vite-plugin";
import react from "@vitejs/plugin-react-swc";
import { qrcode } from "vite-plugin-qrcode";

// https://vite.dev/config/
export default defineConfig({
  plugins: [deno() as PluginOption, react(), qrcode() as PluginOption],
  // use-haptic is imported from ../../src, where "react" would otherwise resolve
  // to the copy in the root node_modules and break hooks.
  resolve: { dedupe: ["react", "react-dom"] },
});
