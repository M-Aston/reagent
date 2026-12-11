import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" makes the built site work from any GitHub Pages path
// (https://<user>.github.io/<repo>/) without configuration.
export default defineConfig({
  plugins: [react()],
  base: "./",
});
