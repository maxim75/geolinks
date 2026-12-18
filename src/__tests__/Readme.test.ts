/// <reference types="node" />
import * as fs from 'fs';
import * as path from 'path';
import { getResourceList } from '../Geolinks';

const readme = fs.readFileSync(path.join(__dirname, '..', '..', 'README.md'), 'utf8');

test.each(getResourceList().map((r) => r.id))('README describes resource %s', (id) => {
  expect(readme).toContain(`| \`${id}\` |`);
});
