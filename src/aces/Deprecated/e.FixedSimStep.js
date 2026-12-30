export const config = {
  deprecated: true,
  returnType: "number",
  description: "Deprecated. Current fixed simulation step in seconds.",
  params: [],
};

export const expose = true;

export default function () {
  return this._fixedSimStepSeconds;
}
