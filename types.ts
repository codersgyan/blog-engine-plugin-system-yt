export interface CGContext {
  content: string;
}

export interface CGPlugin {
  name: string;
  execute: (context: CGContext) => CGContext;
}
