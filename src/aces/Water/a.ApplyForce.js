export const config = {
  highlight: true,
  deprecated: false,
  isAsync: false,
  listName: "Splash",
  displayText: "Splash at X [i]{0}[/i] with strength [i]{1}[/i] and radius [i]{2}[/i]",
  description: "Make a splash anywhere along the surface. Works with any object, no Physics needed.",
  params: [
    {
      id: "x",
      name: "X",
      desc: "X position of the splash in the layout, e.g. Player.X.",
      type: "number",
      initialValue: "0",
    },
    {
      id: "force",
      name: "Strength",
      desc: "How hard to push the surface. Positive pushes it down (like something landing), negative pushes it up. Try 5 to 50.",
      type: "number",
      initialValue: "20",
    },
    {
      id: "surface",
      name: "Radius",
      desc: "How far the splash reaches to each side, in pixels.",
      type: "number",
      initialValue: "20",
    },
  ],
};

export const expose = true;

export default function (x, force, surface) {
  this._applyForceInternal(x, force, surface);
}
