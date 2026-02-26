const path = require('path');
const presets = require('../presets');
const { generateWav } = require('../generator');
const { SOUNDS_DIR, addHooks, getVerbosity, setVerbosity } = require('../config');

function init(verbosity) {
  if (verbosity) {
    setVerbosity(verbosity);
  }
  const level = getVerbosity();

  console.log('Generating sound files...');

  for (const [name, params] of Object.entries(presets)) {
    const outPath = path.join(SOUNDS_DIR, `${name}.wav`);
    generateWav(params, outPath);
    console.log(`  ✓ ${name}.wav`);
  }

  console.log(`\nAdding hooks to ~/.claude/settings.json (verbosity: ${level})...`);
  addHooks(level);
  console.log('  ✓ Hooks added\n');
  console.log('Done! Claude Code will now play sounds on actions.');
  console.log('Run "claude-sounds preview" to hear all sounds.');
  console.log('Run "claude-sounds verbosity <low|medium|high>" to change sound level.');
}

module.exports = init;
