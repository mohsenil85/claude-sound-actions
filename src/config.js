const fs = require('fs');
const path = require('path');
const os = require('os');

const SETTINGS_PATH = path.join(os.homedir(), '.claude', 'settings.json');
const SOUNDS_DIR = path.join(os.homedir(), '.claude', 'sounds');
const CONFIG_PATH = path.join(SOUNDS_DIR, 'config.json');

// Each entry: { event, matcher? }
const HOOK_MAPPING = {
  PreToolUse: [
    { event: 'tool-bash', matcher: 'Bash' },
    { event: 'tool-edit', matcher: 'Edit' },
    { event: 'tool-write', matcher: 'Write' },
    { event: 'tool-start' },
  ],
  PostToolUse: [{ event: 'tool-success' }],
  PostToolUseFailure: [{ event: 'tool-error' }],
  Notification: [{ event: 'notification' }],
  SessionStart: [{ event: 'session-start' }],
  SessionEnd: [{ event: 'session-end' }],
  Stop: [{ event: 'stop' }],
  SubagentStart: [{ event: 'subagent-start' }],
  SubagentStop: [{ event: 'subagent-stop' }],
  UserPromptSubmit: [{ event: 'user-prompt' }],
  TaskCompleted: [{ event: 'task-completed' }],
  PreCompact: [{ event: 'compact' }],
};

// Juiciness levels — controls intensity of sound effects
const JUICINESS_LEVELS = {
  eensy: 0.08,
  chill: 0.25,
  groovy: 0.5,
  juicy: 0.75,
  unhinged: 1.0,
};

const JUICINESS_DESCRIPTIONS = {
  eensy: 'Tiny little clicks and chirps',
  chill: 'Subtle, quiet, short',
  groovy: 'Balanced, moderate',
  juicy: 'Punchy, present, full',
  unhinged: 'Maximum chaos',
};

// Verbosity tiers — each level includes all events from lower levels
const VERBOSITY_TIERS = {
  low: [
    'user-prompt',
  ],
  medium: [
    'user-prompt',
    'session-start',
    'session-end',
    'stop',
    'notification',
    'tool-error',
    'task-completed',
  ],
  high: null, // null = everything
};

const VERBOSITY_LEVELS = Object.keys(VERBOSITY_TIERS);

function readConfig() {
  try {
    return JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf8'));
  } catch {
    return { verbosity: 'high', juiciness: 'unhinged', muted: false };
  }
}

function isMuted() {
  return readConfig().muted === true;
}

function setMuted(muted) {
  const config = readConfig();
  config.muted = muted;
  writeConfig(config);
}

function writeConfig(config) {
  fs.mkdirSync(path.dirname(CONFIG_PATH), { recursive: true });
  fs.writeFileSync(CONFIG_PATH, JSON.stringify(config, null, 2) + '\n');
}

function getVerbosity() {
  return readConfig().verbosity || 'high';
}

function setVerbosity(level) {
  const config = readConfig();
  config.verbosity = level;
  writeConfig(config);
}

function getJuiciness() {
  return readConfig().juiciness || 'unhinged';
}

function setJuiciness(level) {
  const config = readConfig();
  config.juiciness = level;
  writeConfig(config);
}

function getJuicinessMultiplier(level) {
  return JUICINESS_LEVELS[level || getJuiciness()];
}

function getEventsForVerbosity(level) {
  const allowed = VERBOSITY_TIERS[level];
  if (allowed === null) return null; // all events
  return new Set(allowed);
}

function readSettings() {
  try {
    return JSON.parse(fs.readFileSync(SETTINGS_PATH, 'utf8'));
  } catch {
    return {};
  }
}

function writeSettings(settings) {
  fs.mkdirSync(path.dirname(SETTINGS_PATH), { recursive: true });
  fs.writeFileSync(SETTINGS_PATH, JSON.stringify(settings, null, 2) + '\n');
}

function addHooks(verbosity) {
  const level = verbosity || getVerbosity();
  const allowedEvents = getEventsForVerbosity(level);

  const settings = readSettings();
  if (!settings.hooks) settings.hooks = {};

  for (const [hookType, entries] of Object.entries(HOOK_MAPPING)) {
    // Filter entries by verbosity
    const filtered = entries.filter(
      ({ event }) => allowedEvents === null || allowedEvents.has(event)
    );
    if (filtered.length === 0) continue;

    if (!settings.hooks[hookType]) {
      settings.hooks[hookType] = [];
    }

    // Don't add if we already have claude-sounds entries
    const exists = settings.hooks[hookType].some((entry) =>
      entry.hooks?.some((h) => h.command?.includes('claude-sounds'))
    );

    if (!exists) {
      for (const { event, matcher } of filtered) {
        const hookEntry = {
          hooks: [
            {
              type: 'command',
              command: `claude-sounds play ${event}`,
              timeout: 5,
            },
          ],
        };
        if (matcher) {
          hookEntry.matcher = matcher;
        }
        settings.hooks[hookType].push(hookEntry);
      }
    }
  }

  writeSettings(settings);
}

function removeHooks() {
  const settings = readSettings();
  if (!settings.hooks) return;

  for (const hookType of Object.keys(settings.hooks)) {
    settings.hooks[hookType] = settings.hooks[hookType].filter(
      (entry) =>
        !entry.hooks?.some((h) => h.command?.includes('claude-sounds'))
    );

    if (settings.hooks[hookType].length === 0) {
      delete settings.hooks[hookType];
    }
  }

  if (Object.keys(settings.hooks).length === 0) {
    delete settings.hooks;
  }

  writeSettings(settings);
}

module.exports = {
  SOUNDS_DIR,
  HOOK_MAPPING,
  VERBOSITY_TIERS,
  VERBOSITY_LEVELS,
  JUICINESS_LEVELS,
  JUICINESS_DESCRIPTIONS,
  readSettings,
  writeSettings,
  addHooks,
  removeHooks,
  getVerbosity,
  setVerbosity,
  getEventsForVerbosity,
  getJuiciness,
  setJuiciness,
  getJuicinessMultiplier,
  isMuted,
  setMuted,
};
