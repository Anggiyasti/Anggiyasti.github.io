import { defineConfig } from "astro/config";
import icon from "astro-icon";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  integrations: [icon()],
  output: "static",
  site: "https://anggiyasti.github.io",
  vite: {
    plugins: [tailwindcss()],
  },
});
