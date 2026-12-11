import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: '/my-profile/',
  build: {
    // The three chunk (~920 kB) is lazy-loaded, so it does not block first paint.
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        // Keep the 3D stack out of the entry bundle: it is only reached
        // through the lazy canvases in src/components/canvas/index.js.
        manualChunks(id) {
          // Vite's preload helper is used by the entry; without this Rollup
          // folds it into the three chunk and the entry then imports three eagerly.
          if (id.includes('vite/preload-helper')) return 'vendor';
          if (!id.includes('node_modules')) return undefined;
          if (/node_modules\/(three|three-stdlib|three-mesh-bvh|@react-three|@react-spring|maath|camera-controls|troika-[^/]+|@monogrid|meshline|stats-gl|stats\.js|detect-gpu|hls\.js|suspend-react|its-fine|zustand|react-reconciler|tunnel-rat|@use-gesture|glsl-noise|@mediapipe)\//.test(id)) {
            return 'three';
          }
          if (/node_modules\/(react|react-dom|scheduler)\//.test(id)) {
            return 'react';
          }
          return 'vendor';
        }
      }
    }
  }
});
