export const config = {
  highlight: false,
  deprecated: false,
  isAsync: false,
  listName: "Flatten surface",
  displayText: "Flatten surface by [i]{0}[/i]%",
  description: "Instantly calm the water. 100 makes it completely flat, 50 halves the waves.",
  params: [
    {
      id: "percentage",
      name: "Percentage",
      desc: "How much to calm the water, from 0 (no change) to 100 (completely flat).",
      type: "number",
      initialValue: "100",
    },
  ],
};

export const expose = true;

export default function (percentage) {
  this._flattenSurfaceInternal(percentage);
}