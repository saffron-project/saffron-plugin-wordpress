import { cpSync, mkdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const out = join('release', 'saffron-plugin-wordpress');
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
cpSync('saffron-plugin.json', join(out, 'saffron-plugin.json'));
cpSync(join('dist', 'main.js'), join(out, 'main.js'));
console.log(out);
