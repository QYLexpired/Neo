import { compile } from 'sass';
import { writeFileSync } from 'fs';
import { dirname, resolve } from 'path';
import { fileURLToPath } from 'url';
import postcss from 'postcss';
import discardDuplicates from 'postcss-discard-duplicates';
import mergeRules from 'postcss-merge-rules';
const processor = postcss([discardDuplicates(), mergeRules()]);
function optimizeCss(css) {
  return processor.process(css, { from: undefined }).css;
}
const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');
const scssPath = resolve(root, 'styles/theme.scss');
const cssPath = resolve(root, 'theme.css');
const result = compile(scssPath, { style: 'compressed' });
writeFileSync(cssPath, optimizeCss(result.css));
console.log('Build complete: theme.css');
