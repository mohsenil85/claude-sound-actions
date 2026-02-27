const sfxr = require('jsfxr');
const fs = require('fs');
const path = require('path');

// Params that lerp toward 0 at low juiciness
const ZERO_LERP_PARAMS = [
  'p_env_punch', 'p_lpf_resonance', 'p_vib_strength',
  'p_pha_offset', 'p_pha_ramp', 'p_freq_dramp', 'p_duty_ramp',
];

// Params that lerp toward a fraction of their preset value at low juiciness
const FLOOR_LERP_PARAMS = {
  p_env_sustain: 0.4,
  p_env_decay: 0.4,
  p_arp_mod: 0.3,
  p_freq_ramp: 0.5,
  sound_vol: 0.5,
};

/**
 * Apply juiciness scaling to a set of synth parameters.
 * @param {object} params - original preset parameters
 * @param {number} multiplier - juiciness multiplier (0-1)
 * @returns {object} scaled parameters
 */
function applyJuiciness(params, multiplier) {
  if (multiplier >= 1.0) return params;

  const scaled = { ...params };

  // Lerp toward 0
  for (const key of ZERO_LERP_PARAMS) {
    if (key in scaled) {
      scaled[key] = scaled[key] * multiplier;
    }
  }

  // Lerp toward a floor fraction of the preset value
  for (const [key, floor] of Object.entries(FLOOR_LERP_PARAMS)) {
    if (key in scaled) {
      const tame = scaled[key] * floor;
      scaled[key] = tame + (scaled[key] - tame) * multiplier;
    }
  }

  return scaled;
}

/**
 * Generate a WAV file from jsfxr synth parameters.
 * @param {object} params - jsfxr parameter object
 * @param {string} outPath - output file path for the WAV
 * @param {number} [juiciness=1.0] - juiciness multiplier (0-1)
 */
function generateWav(params, outPath, juiciness) {
  const scaled = juiciness != null ? applyJuiciness(params, juiciness) : params;

  const p = new sfxr.Params();
  Object.assign(p, scaled);

  const sound = new sfxr.SoundEffect(p).generate();
  const matches = sound.dataURI.match(/^data:.+\/(.+);base64,(.*)$/);
  if (!matches) {
    throw new Error('Failed to generate WAV data');
  }

  const buffer = Buffer.from(matches[2], 'base64');
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, buffer);
}

module.exports = { generateWav, applyJuiciness };
