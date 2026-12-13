import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // server: {
  //   // Dev only: forward /api to Express. In production Nginx does this job.
  //   proxy: { "/api": "http://localhost:3000" },
  // },
});
