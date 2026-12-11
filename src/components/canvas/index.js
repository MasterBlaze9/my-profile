import { lazy } from "react";
import withLazyCanvas from "./withLazyCanvas";

// three.js, @react-three/* and the scene code load in their own chunk, only
// once a canvas is about to scroll into view, so the first paint stays light.
export const EarthCanvas = withLazyCanvas(lazy(() => import("./Earth")));
export const BallCanvas = withLazyCanvas(lazy(() => import("./Ball")));
export const StarsCanvas = withLazyCanvas(lazy(() => import("./Stars")), {
  className: "stars-canvas-container",
});
