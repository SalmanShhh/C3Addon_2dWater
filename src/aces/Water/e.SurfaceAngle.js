export const config = {
  returnType: "number",
  description: "Slope of the water surface at an X position, in degrees. 0 is flat. Use it with Set angle to tilt floating objects.",
  params: [
    {
      id: "x",
      name: "X",
      desc: "X position in the layout.",
      type: "number",
    },
  ],
};

export const expose = true;

export default function (x) {
  return this._getSurfaceAngle(x);
}
