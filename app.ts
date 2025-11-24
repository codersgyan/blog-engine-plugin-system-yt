import { BlogEngine } from './blogEngine.ts';
import upperCasePlugin from './plugins/upperCasePlugin.ts';
import emojiPlugin from './plugins/emojiWrapperPlugin.ts';

const blogEngine = new BlogEngine();

blogEngine.use(upperCasePlugin).use(emojiPlugin);

const result = blogEngine.process(
  'This is my first blog post'
);

console.log(result);
