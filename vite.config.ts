import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, ".", "GITHUB_");
  const [owner, repository] = env.GITHUB_REPOSITORY?.split("/") ?? [];
  const isUserSite = repository === `${owner}.github.io`;
  const base = env.GITHUB_ACTIONS === "true" && repository && !isUserSite
    ? `/${repository}/`
    : "/";

  return {
    base,
    plugins: [react(), tailwindcss()],
  };
});
