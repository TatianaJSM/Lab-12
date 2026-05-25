import { defineConfig } from "vite";

export default defineConfig(({ mode }) => {
  return {
    root: ".",
    base: mode === "production" ? "/Lab-12/" : "/",
    test: {
      environment: "jsdom",
      globals: true
    }
  };
});