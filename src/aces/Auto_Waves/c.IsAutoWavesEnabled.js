export const config = {
  highlight: false,
  deprecated: false,
  isTrigger: false,
  isInvertible: true,
  listName: "Are auto-waves enabled",
  displayText: "Are auto-waves enabled",
  description: "True if the continuous rolling waves are turned on.",
  params: [],
};

export const expose = false;

export default function () {
  return this._autowavesEnabled;
}
