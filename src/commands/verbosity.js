const {
  VERBOSITY_LEVELS,
  VERBOSITY_TIERS,
  getVerbosity,
  setVerbosity,
  removeHooks,
  addHooks,
} = require('../config');

function verbosity(level) {
  if (!level) {
    const current = getVerbosity();
    console.log(`Current verbosity: ${current}\n`);
    console.log('Available levels:');
    for (const l of VERBOSITY_LEVELS) {
      const events = VERBOSITY_TIERS[l];
      const desc = events === null ? 'all sounds' : events.join(', ');
      const marker = l === current ? ' ←' : '';
      console.log(`  ${l}: ${desc}${marker}`);
    }
    console.log('\nUsage: claude-sounds verbosity <low|medium|high>');
    return;
  }

  if (!VERBOSITY_LEVELS.includes(level)) {
    console.error(`Invalid verbosity: "${level}". Must be one of: ${VERBOSITY_LEVELS.join(', ')}`);
    process.exit(1);
  }

  setVerbosity(level);

  // Re-install hooks at the new level
  removeHooks();
  addHooks(level);

  const events = VERBOSITY_TIERS[level];
  const desc = events === null ? 'all sounds' : `${events.length} sounds`;
  console.log(`Verbosity set to: ${level} (${desc})`);
  console.log('Hooks updated.');
}

module.exports = verbosity;
