import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Site served at https://ymaellourenco.github.io/ (user site), so base is "/".
export default defineConfig({
  plugins: [react()],
  base: "/",
});
