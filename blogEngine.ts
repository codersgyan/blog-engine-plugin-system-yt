import { PluginManager } from './pluginManager.ts';
import type { CGContext, CGPlugin } from './types.ts';

export class BlogEngine {
  pluginManager: PluginManager;

  constructor() {
    this.pluginManager = new PluginManager();
  }

  use(plugin: CGPlugin) {
    this.pluginManager.register(plugin);

    return this;
  }

  process(content: string): CGContext {
    console.log('Content is processing...\n');

    const context: CGContext = {
      content: content,
    };

    const finalResult = this.pluginManager.execute(context);

    return finalResult;
  }
}
