const path = require('path');
const presets = require('../presets');
const { generateWav } = require('../generator');
const {
  SOUNDS_DIR,
  JUICINESS_LEVELS,
  JUICINESS_DESCRIPTIONS,
  getJuiciness,
  setJuiciness,
  getJuicinessMultiplier,
} = require('../config');

const LEVEL_NAMES = Object.keys(JUICINESS_LEVELS);

function juiciness(level) {
  if (!level) {
    const current = getJuiciness();
    console.log(`Current juiciness: ${current}\n`);
    console.log('Available levels:');
    for (const l of LEVEL_NAMES) {
      const marker = l === current ? ' ←' : '';
      console.log(`  ${l}: ${JUICINESS_DESCRIPTIONS[l]}${marker}`);
    }
    console.log('\nUsage: claude-sounds juiciness <chill|groovy|juicy|unhinged>');
    return;
  }

  if (!LEVEL_NAMES.includes(level)) {
    console.error(`Invalid juiciness: "${level}". Must be one of: ${LEVEL_NAMES.join(', ')}`);
    process.exit(1);
  }

  setJuiciness(level);
  const multiplier = getJuicinessMultiplier(level);

  console.log(`Regenerating sounds at juiciness: ${level}...`);
  for (const [name, params] of Object.entries(presets)) {
    const outPath = path.join(SOUNDS_DIR, `${name}.wav`);
    generateWav(params, outPath, multiplier);
    console.log(`  ✓ ${name}.wav`);
  }

  console.log(`\nJuiciness set to: ${level} (${JUICINESS_DESCRIPTIONS[level]})`);
}

module.exports = juiciness;
