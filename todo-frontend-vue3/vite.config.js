import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { fileURLToPath, URL } from "node:url";

export default () => {
  const baseURL =
    process.env.APP_ENV === "development" ? "/" : "/todo-frontend-vue3/";

  return defineConfig({
    plugins: [vue()],

    resolve: {
      alias: {
        "@": fileURLToPath(new URL("./src", import.meta.url)),
      },
    },

    server: {
      host: "localhost",
      port: 8081,
      proxy: {
        "/todoapi": {
          target: "http://localhost:3001",
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/todoapi/, ""),
        },
      },
    },
    base: baseURL,
  });
};
