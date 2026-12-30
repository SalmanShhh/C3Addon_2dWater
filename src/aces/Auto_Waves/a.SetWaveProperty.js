export const config = {
  highlight: false,
  deprecated: false,
  isAsync: false,
  listName: "Set wave property",
  displayText: "Set wave [i]{0}[/i] to [i]{1}[/i]",
  description: "Change the size and speed of the auto-waves: magnitude, period or wave length.",
  params: [
    {
      id: "property",
      name: "Property",
      desc: "Magnitude: height in pixels, before Spread flattens it. Period: seconds for one wave. Wave length: distance between waves in pixels.",
      type: "combo",
      initialValue: "magnitude",
      items: [
        { magnitude: "Magnitude" },
        { period: "Period" },
        { wave_length: "Wave length" },
      ],
    },
    {
      id: "value",
      name: "Value",
      desc: "The new value: pixels for magnitude and wave length, seconds for period.",
      type: "number",
      initialValue: "20",
    },
  ],
};

export const expose = true;

export default function (property, value) {
  this._setWaveProperty(property, value);
}
