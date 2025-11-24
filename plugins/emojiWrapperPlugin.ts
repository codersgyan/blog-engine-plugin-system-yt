import type { CGContext, CGPlugin } from '../types.ts';

const plugin: CGPlugin = {
  name: 'emojiWrapper',
  execute: (context: CGContext): CGContext => {
    const content = context.content;

    const result = `😅🎉 ${content} 🎉😅`;

    return { ...context, content: result };
  },
};

export default plugin;
