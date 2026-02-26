const fs = require('fs');
const { SOUNDS_DIR, removeHooks } = require('../config');

function remove() {
  console.log('Removing hooks from ~/.claude/settings.json...');
  removeHooks();
  console.log('  ✓ Hooks removed');

  console.log('Removing generated sound files...');
  try {
    fs.rmSync(SOUNDS_DIR, { recursive: true, force: true });
    console.log('  ✓ Sound files removed');
  } catch {
    console.log('  ✓ No sound files to remove');
  }

  console.log('\nDone! All claude-sound-actions hooks and files have been removed.');
}

module.exports = remove;
