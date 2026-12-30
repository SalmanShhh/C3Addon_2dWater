export const config = {
  highlight: false,
  deprecated: false,
  isAsync: false,
  listName: "Set splash property",
  displayText: "Set splash [i]{0}[/i] to [i]{1}[/i]",
  description: "Change the strength or radius of automatic Physics splashes, for every object without its own setting.",
  params: [
    {
      id: "setting",
      name: "Property",
      desc: "Which splash property to change.",
      type: "combo",
      initialValue: "force_multiplier",
      items: [
        { force_multiplier: "Strength" },
        { surface_radius: "Radius" },
      ],
    },
    {
      id: "value",
      name: "Value",
      desc: "Strength: multiplies the falling speed, 0.05 is the default and 0 means no splash. Radius: in pixels.",
      type: "number",
      initialValue: "0.05",
    },
  ],
};

export const expose = true;

export default function (setting, value) {
  this._setDefaultBuoyancyValue(setting, value);
}
