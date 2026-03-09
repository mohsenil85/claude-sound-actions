const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');
const { SOUNDS_DIR, isMuted } = require('../config');

function play(event) {
  if (!event) {
    console.error('Usage: claude-sounds play <event>');
    process.exit(1);
  }

  if (isMuted()) {
    process.exit(0);
  }

  const wavPath = path.join(SOUNDS_DIR, `${event}.wav`);

  if (!fs.existsSync(wavPath)) {
    // Silently exit if sound file doesn't exist — don't block Claude
    process.exit(0);
  }

  // Spawn afplay detached so it doesn't block
  const child = spawn('afplay', [wavPath], {
    detached: true,
    stdio: 'ignore',
  });
  child.unref();
}

module.exports = play;
