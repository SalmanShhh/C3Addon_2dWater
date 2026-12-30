export const config = {
  highlight: false,
  deprecated: false,
  isAsync: false,
  listName: "Set enabled",
  displayText: "Set enabled to [i]{0}[/i]",
  description: "Turn the water on or off. While off, the surface freezes and uses no CPU.",
  params: [
    {
      id: "enabled",
      name: "Enabled",
      desc: "Tick to turn the water on, untick to turn it off.",
      type: "boolean",
      initialValue: "true",
    },
  ],
};

export const expose = true;

export default function (enabled) {
  this.enabled = enabled;
}
