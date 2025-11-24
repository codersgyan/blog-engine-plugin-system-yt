import type { CGContext, CGPlugin } from '../types.ts';

const plugin: CGPlugin = {
  name: 'upperCase',
  execute: (context: CGContext): CGContext => {
    const content = context.content;

    const result = content.toUpperCase();

    return { ...context, content: result };
  },
};

export default plugin;
