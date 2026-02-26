const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');
const presets = require('../presets');
const { SOUNDS_DIR } = require('../config');
const { generateWav } = require('../generator');

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function preview() {
  const events = Object.keys(presets);

  console.log('Previewing all sounds:\n');

  for (const event of events) {
    const wavPath = path.join(SOUNDS_DIR, `${event}.wav`);

    // Generate on the fly if not yet initialized
    if (!fs.existsSync(wavPath)) {
      fs.mkdirSync(SOUNDS_DIR, { recursive: true });
      generateWav(presets[event], wavPath);
    }

    console.log(`  ▶ ${event}`);
    execSync(`afplay "${wavPath}"`);
    await sleep(300);
  }

  console.log('\nDone!');
}

module.exports = preview;
