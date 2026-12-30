export const config = {
  deprecated: true,
  returnType: "number",
  description: "Deprecated. Current number of mesh rows.",
  params: [],
};

export const expose = true;

export default function () {
  return this._meshRows;
}
