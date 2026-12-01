'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { renderReadme } = require('./index');
test('renders a complete document', () => { const out = renderReadme({ name: 'Demo', description: 'Example', install: 'npm install', usage: 'npm start', license: 'MIT' }); assert.ok(out.startsWith('# Demo')); assert.ok(out.includes('## Usage')); assert.ok(out.includes('MIT')); });
test('requires project metadata', () => { assert.throws(() => renderReadme({})); assert.throws(() => renderReadme({ name: 'Demo' })); });
