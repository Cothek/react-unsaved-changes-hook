import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.tsx"],
  format: ["cjs", "esm"],
  dts: true, // Generate .d.ts files
  external: ["react", "react-dom"], // Mark peer dependencies as external
  clean: true, // Clean output directory before building
  sourcemap: true,
});
