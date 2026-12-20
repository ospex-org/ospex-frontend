import { mergeConfig } from "vite";
import { configDefaults, defineConfig } from "vitest/config";
import viteConfig from "./vite.config";

const routeTests = ["tests/routes.test.tsx"];

export default mergeConfig(viteConfig, defineConfig({
  test: {
    projects: [
      { extends: true, test: { name: "routes", include: routeTests, environment: "jsdom" } },
      { extends: true, test: { name: "helpers", exclude: [...configDefaults.exclude, ...routeTests], environment: "node" } },
    ],
  },
}));
