const sfxr = require('jsfxr');
const fs = require('fs');
const path = require('path');

/**
 * Generate a WAV file from jsfxr synth parameters.
 * @param {object} params - jsfxr parameter object
 * @param {string} outPath - output file path for the WAV
 */
function generateWav(params, outPath) {
  const p = new sfxr.Params();
  Object.assign(p, params);

  const sound = new sfxr.SoundEffect(p).generate();
  const matches = sound.dataURI.match(/^data:.+\/(.+);base64,(.*)$/);
  if (!matches) {
    throw new Error('Failed to generate WAV data');
  }

  const buffer = Buffer.from(matches[2], 'base64');
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, buffer);
}

module.exports = { generateWav };
