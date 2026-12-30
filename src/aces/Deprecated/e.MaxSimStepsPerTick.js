export const config = {
  deprecated: true,
  returnType: "number",
  description: "Deprecated. Current max fixed simulation steps processed per tick.",
  params: [],
};

export const expose = true;

export default function () {
  return this._maxSimStepsPerTick;
}
