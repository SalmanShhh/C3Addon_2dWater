export const config = {
  highlight: false,
  deprecated: false,
  isTrigger: false,
  isInvertible: true,
  listName: "Are Physics splashes enabled",
  displayText: "Are Physics splashes enabled",
  description: "True if automatic Physics splashes are turned on.",
  params: [],
};

export const expose = false;

export default function () {
  return this._autoPhysicsForce;
}
