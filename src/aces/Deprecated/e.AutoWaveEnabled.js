export const config = {
  deprecated: true,
  returnType: "number",
  description: "Deprecated, use the Are auto-waves enabled condition instead. 1 if auto-waves are currently enabled, 0 if disabled.",
  params: [],
};

export const expose = true;

export default function () {
  return this._autowavesEnabled ? 1 : 0;
}
