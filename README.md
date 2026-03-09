# claude-sound-actions

Procedurally-generated monkey-themed 8-bit sound effects for Claude Code.

Every tool call, session event, and notification gets its own chirpy, screechy, or triumphant primate noise — generated at install time via [jsfxr](https://github.com/nicklausw/jsfxr) and played back with macOS `afplay`.

## Quick Start

```bash
git clone <repo-url> && cd claude-sound-actions
npm install
npm link
claude-sounds init
```

That's it. Claude Code will now make monkey noises.

## Commands

| Command | Description |
|---|---|
| `claude-sounds init [level]` | Generate WAV files and add hooks to Claude Code (default: `high`) |
| `claude-sounds remove` | Remove all hooks and delete generated sound files |
| `claude-sounds play <event>` | Play a single sound by event name (used internally by hooks) |
| `claude-sounds preview` | Play all 15 sounds sequentially |
| `claude-sounds verbosity [level]` | Show current verbosity, or set it to `low`, `medium`, or `high` |
| `claude-sounds juiciness [level]` | Show current juiciness, or set it to `eensy`, `chill`, `groovy`, `juicy`, or `unhinged` |
| `claude-sounds mute` | Mute all sounds |
| `claude-sounds unmute` | Unmute sounds |

## Verbosity Levels

Control how chatty the monkeys are:

| Level | Sounds | Events |
|---|---|---|
| **low** | 1 | `user-prompt` |
| **medium** | 7 | `user-prompt`, `session-start`, `session-end`, `stop`, `notification`, `tool-error`, `task-completed` |
| **high** | 15 | All sounds (default) |

Change verbosity at any time:

```bash
claude-sounds verbosity medium
```

This updates both the config and the Claude Code hooks in one step.

## Juiciness Levels

Control the intensity of each sound effect (orthogonal to verbosity — juiciness scales *how* sounds play, verbosity controls *which* sounds play):

| Level | Intensity | Vibe |
|---|---|---|
| **eensy** | 8% | Tiny little clicks and chirps |
| **chill** | 25% | Subtle, quiet, short |
| **groovy** | 50% | Balanced, moderate |
| **juicy** | 75% | Punchy, present, full |
| **unhinged** | 100% | Maximum chaos (default) |

Change juiciness at any time — sounds are regenerated automatically:

```bash
claude-sounds juiciness groovy
```

## Mute

Quickly silence all sounds without changing your verbosity or juiciness settings:

```bash
claude-sounds mute     # silence all sounds
claude-sounds unmute   # re-enable sounds
```

Hooks stay installed — muting just skips playback, so you can toggle instantly.

## Sound Events

| Event | Hook | Description |
|---|---|---|
| `tool-start` | PreToolUse | Excited chimp grabbing a tool — fast rising chirp |
| `tool-bash` | PreToolUse (Bash) | Monkey typing — clicky bash sound |
| `tool-edit` | PreToolUse (Edit) | Monkey editing — tiny precise chirp |
| `tool-write` | PreToolUse (Write) | Monkey scribbling — scratchy write sound |
| `tool-success` | PostToolUse | Happy monkey screech — ascending arp with punch |
| `tool-error` | PostToolUseFailure | Angry monkey slap — noisy descending smack |
| `session-start` | SessionStart | Monkey troop waking up — rising powerup with wobble |
| `session-end` | SessionEnd | Monkeys going to sleep — descending with fade |
| `stop` | Stop | Monkey victory dance — bouncy ascending |
| `notification` | Notification | Monkey sees a banana — sharp attention screech |
| `subagent-start` | SubagentStart | Baby monkey spawned — tiny high chirp |
| `subagent-stop` | SubagentStop | Baby monkey returned — tiny descending chirp |
| `user-prompt` | UserPromptSubmit | Monkey hears you — quick pop/click |
| `task-completed` | TaskCompleted | Full banana obtained — triumphant jingle |
| `compact` | PreCompact | Brain getting squished — descending wobbly noise |

## How It Works

1. **`claude-sounds init`** uses [jsfxr](https://github.com/nicklausw/jsfxr) to synthesize 15 WAV files from hardcoded synth parameters and writes them to `~/.claude/sounds/`
2. It then adds entries to `~/.claude/settings.json` under the `hooks` key, mapping Claude Code hook events to `claude-sounds play <event>` commands
3. When Claude Code fires a hook, it runs the corresponding `claude-sounds play` command, which spawns `afplay` in a detached process so playback never blocks Claude

All sounds are generated locally — no downloads, no network requests.

## Uninstall

```bash
claude-sounds remove   # remove hooks and sound files
npm unlink -g claude-sound-actions   # remove the global CLI
```

## Requirements

- **macOS** (uses `afplay` for audio playback)
- **Node.js** >= 18
- **Claude Code** with hooks support

## License

MIT
