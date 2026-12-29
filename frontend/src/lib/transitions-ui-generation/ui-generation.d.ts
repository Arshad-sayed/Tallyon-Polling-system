export type GenerateVariant =
  | "ui"
  | "generation"
  | "text"
  | "small-text"
  | "image"
  | "auto"
  | "transform"
  | "scan"
  | "analyze";

export type GenerateOptions = {
  variant?: GenerateVariant;
  mode?: "skeleton" | "skeleton-texts";
  duration?: number;
  delay?: number;
  onDone?: ((element: Element) => void) | null;
};

export type GenerateRun = {
  finished: Promise<Element>;
  cancel: () => void;
  element: Element;
};

export function generate(
  el: Element | string,
  options?: GenerateOptions,
): GenerateRun;
