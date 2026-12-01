'use strict';
function renderReadme(config) {
  if (!config || typeof config.name !== 'string' || !config.name.trim()) throw new Error('name is required');
  if (typeof config.description !== 'string' || !config.description.trim()) throw new Error('description is required');
  let text = '# ' + config.name.trim() + '\n\n' + config.description.trim() + '\n';
  for (const [key, title] of [['install', 'Installation'], ['usage', 'Usage']]) {
    if (config[key]) text += '\n## ' + title + '\n\n```sh\n' + String(config[key]).trim() + '\n```\n';
  }
  if (config.license) text += '\n## License\n\n' + String(config.license).trim() + '\n';
  return text;
}
if (require.main === module) {
  const fs = require('node:fs');
  try { if (!process.argv[2]) throw new Error('Usage: node index.js project.json'); process.stdout.write(renderReadme(JSON.parse(fs.readFileSync(process.argv[2], 'utf8')))); }
  catch (error) { console.error(error.message); process.exitCode = 1; }
}
module.exports = { renderReadme };
