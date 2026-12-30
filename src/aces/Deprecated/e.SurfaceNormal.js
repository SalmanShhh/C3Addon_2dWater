export const config = {
  deprecated: true,
  returnType: "number",
  description: "Deprecated, use SurfaceAngle(x) - 90 instead (in degrees). Upward surface normal angle in radians for the water surface at world X position x.",
  params: [
    {
      id: "x",
      name: "X",
      desc: "World X coordinate.",
      type: "number",
    },
  ],
};

export const expose = true;

export default function (x) {
  return this._getSurfaceNormalRadians(x);
}