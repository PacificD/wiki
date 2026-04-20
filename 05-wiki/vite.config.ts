import { reactRouter } from "@react-router/dev/vite";
import netlify from "@netlify/vite-plugin";
import netlifyReactRouter from "@netlify/vite-plugin-react-router";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig(({ mode }) => ({
  plugins:
    mode === "test"
      ? [tsconfigPaths()]
      : [reactRouter(), tsconfigPaths(), netlifyReactRouter(), netlify()],
  test: {
    environment: "jsdom",
  },
}));
