import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  devtools: {
    apply: "serve",
  },
  plugins: [react(), tsconfigPaths(), tailwindcss()],
});
