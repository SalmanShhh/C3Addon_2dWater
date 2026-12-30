export const config = {
  highlight: false,
  deprecated: false,
  isAsync: false,
  listName: "Set auto-waves enabled",
  displayText: "Set auto-waves enabled to [i]{0}[/i]",
  description: "Turn the continuous rolling waves on or off.",
  params: [
    {
      id: "enabled",
      name: "Enabled",
      desc: "Tick to turn auto-waves on, untick to turn them off.",
      type: "boolean",
      initialValue: "true",
    },
  ],
};

export const expose = true;

export default function (enabled) {
  this._autowavesEnabled = enabled;
  if (enabled && !this._isTicking()) this._setTicking(true);
}
