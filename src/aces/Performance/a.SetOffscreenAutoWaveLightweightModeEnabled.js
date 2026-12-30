export const config = {
  highlight: false,
  deprecated: false,
  isAsync: false,
  listName: "Set lightweight waves enabled",
  displayText: "Set lightweight waves enabled to [i]{0}[/i]",
  description: "Save CPU by drawing only the auto-waves and ignoring splashes. Good for off-screen or background water.",
  params: [
    {
      id: "enabled",
      name: "Enabled",
      desc: "Tick to draw auto-waves only, untick for full water with splashes.",
      type: "boolean",
      initialValue: "false",
    },
  ],
};

export const expose = true;

export default function (enabled) {
  this._setOffscreenAutoWaveLightweightModeEnabled(enabled);
}
