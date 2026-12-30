export const config = {
  highlight: false,
  deprecated: false,
  isAsync: false,
  listName: "Set water property",
  displayText: "Set water [i]{0}[/i] to [i]{1}[/i]",
  description: "Change how the water feels: tension, dampening, spread or max wave height.",
  params: [
    {
      id: "property",
      name: "Property",
      desc: "Tension: how springy. Dampening: how fast it calms down. Spread: how fast ripples travel. Max wave height: limit in pixels, 0 for none.",
      type: "combo",
      initialValue: "tension",
      items: [
        { tension: "Tension" },
        { dampening: "Dampening" },
        { spread: "Spread" },
        { max_wave_height: "Max wave height" },
      ],
    },
    {
      id: "value",
      name: "Value",
      desc: "The new value. Tension and dampening are usually 0.005 to 0.1, spread 0 to 0.5.",
      type: "number",
      initialValue: "0.025",
    },
  ],
};

export const expose = true;

export default function (property, value) {
  this._setWaterProperty(property, value);
}
