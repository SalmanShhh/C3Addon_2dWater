export const config = {
  highlight: false,
  deprecated: false,
  isAsync: false,
  listName: "Set Physics splashes enabled",
  displayText: "Set Physics splashes enabled to [i]{0}[/i]",
  description: "Turn automatic splashes on or off. While on, any object with the Physics behavior splashes when it enters the water.",
  params: [
    {
      id: "enabled",
      name: "Enabled",
      desc: "Tick to turn automatic Physics splashes on, untick to turn them off.",
      type: "boolean",
      initialValue: "true",
    },
  ],
};

export const expose = true;

export default function (enabled) {
  this._autoPhysicsForce = !!enabled;
  if (this._autoPhysicsForce && !this._isTicking()) this._setTicking(true);
  if (!this._autoPhysicsForce) this._physicsTracked.clear();
}
