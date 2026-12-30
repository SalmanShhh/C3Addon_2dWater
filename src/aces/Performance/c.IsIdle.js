export const config = {
  highlight: false,
  deprecated: false,
  isTrigger: false,
  isInvertible: true,
  listName: "Is idle",
  displayText: "Is idle",
  description: "True if the water has settled and is not using any CPU. It never settles while auto-waves or Physics splashes are enabled.",
  params: [],
};

export const expose = false;

export default function () {
  return !this._isTicking();
}
