const { isMuted, setMuted } = require('../config');

function mute(arg) {
  if (arg === 'on' || arg === undefined) {
    setMuted(true);
    console.log('Sounds muted.');
  } else if (arg === 'off') {
    setMuted(false);
    console.log('Sounds unmuted.');
  } else if (arg === 'status') {
    console.log(isMuted() ? 'Muted' : 'Not muted');
  } else {
    console.error('Usage: claude-sounds mute [on|off|status]');
    process.exit(1);
  }
}

module.exports = mute;
