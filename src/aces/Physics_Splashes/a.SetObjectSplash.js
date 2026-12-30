export const config = {
  highlight: false,
  deprecated: false,
  isAsync: false,
  listName: "Set object splash",
  displayText: "Set [i]{0}[/i] splash [i]{1}[/i] to [i]{2}[/i] ([i]{3}[/i])",
  description: "Give an object its own splash strength or radius, so rocks can splash more than leaves.",
  params: [
    {
      id: "object",
      name: "Object",
      desc: "Object with the Physics behavior. Families work too.",
      type: "object",
    },
    {
      id: "property",
      name: "Property",
      desc: "Which splash property to change.",
      type: "combo",
      initialValue: "strength",
      items: [
        { strength: "Strength" },
        { radius: "Radius" },
      ],
    },
    {
      id: "value",
      name: "Value",
      desc: "Strength: multiplies the falling speed, 0.05 is the default and 0 means no splash. Radius: in pixels.",
      type: "number",
      initialValue: "0.1",
    },
    {
      id: "applyTo",
      name: "Apply to",
      desc: "All: every instance, including ones created later. Picked: only the instances picked by this event.",
      type: "combo",
      initialValue: "all",
      items: [
        { all: "All instances" },
        { picked: "Picked instances" },
      ],
    },
  ],
};

export const expose = true;

export default function (object, property, value, applyTo) {
  this._setObjectSplash(object, property, value, applyTo);
}
