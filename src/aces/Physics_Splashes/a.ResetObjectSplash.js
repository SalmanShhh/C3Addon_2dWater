export const config = {
  highlight: false,
  deprecated: false,
  isAsync: false,
  listName: "Reset object splash",
  displayText: "Reset [i]{0}[/i] splash ([i]{1}[/i])",
  description: "Remove an object's own splash strength and radius, so it uses the default splash again.",
  params: [
    {
      id: "object",
      name: "Object",
      desc: "Object with the Physics behavior. Families work too.",
      type: "object",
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

export default function (object, applyTo) {
  this._resetObjectSplash(object, applyTo);
}
