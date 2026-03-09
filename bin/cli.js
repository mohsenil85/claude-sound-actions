#!/usr/bin/env node

const command = process.argv[2];
const args = process.argv.slice(3);

switch (command) {
  case 'init': {
    const init = require('../src/commands/init');
    init(args[0]); // optional verbosity level
    break;
  }
  case 'remove': {
    const remove = require('../src/commands/remove');
    remove();
    break;
  }
  case 'play': {
    const play = require('../src/commands/play');
    play(args[0]);
    break;
  }
  case 'preview': {
    const preview = require('../src/commands/preview');
    preview();
    break;
  }
  case 'verbosity': {
    const verbosity = require('../src/commands/verbosity');
    verbosity(args[0]);
    break;
  }
  case 'juiciness': {
    const juiciness = require('../src/commands/juiciness');
    juiciness(args[0]);
    break;
  }
  case 'mute': {
    const mute = require('../src/commands/mute');
    mute(args[0]);
    break;
  }
  case 'unmute': {
    const mute = require('../src/commands/mute');
    mute('off');
    break;
  }
  default:
    console.log('claude-sound-actions - Sound effects for Claude Code\n');
    console.log('Usage: claude-sounds <command>\n');
    console.log('Commands:');
    console.log('  init [level]       Generate sounds and add hooks (default: high)');
    console.log('  remove             Remove hooks and sound files');
    console.log('  play <event>       Play a sound by event name (used by hooks)');
    console.log('  preview            Preview all sounds');
    console.log('  verbosity [level]  Get or set verbosity (low, medium, high)');
    console.log('  juiciness [level]  Get or set juiciness (eensy, chill, groovy, juicy, unhinged)');
    console.log('  mute               Mute all sounds');
    console.log('  unmute             Unmute sounds');
    break;
}
