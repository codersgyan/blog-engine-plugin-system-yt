import type { CGContext, CGPlugin } from './types.ts';

export class PluginManager {
  plugins: CGPlugin[] = [];

  register(plugin: CGPlugin) {
    if (!plugin.name) {
      throw new Error('Plugin name is required.');
    }

    this.plugins.push(plugin);
    console.log(`✓ Plugin: ${plugin.name} registered!`);
  }

  execute(context: CGContext): CGContext {
    let result = { ...context };

    for (const plugin of this.plugins) {
      result = plugin.execute(result);
    }

    return result;
  }
}
