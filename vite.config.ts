import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  vite: {
    ssr: {
      external: [
        "firebase-admin/app",
        "firebase-admin/auth",
        "firebase-admin/firestore",
      ],
    },
  },
  nitro: {
    preset: "vercel",
  },
  tanstackStart: {
    server: { 
      entry: "server",
      prerender: [],
      routes: [],
    },
  },
});
