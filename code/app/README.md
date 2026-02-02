# DUCK Printer App

A simple Node.js application that prints "DUCK" to the console every 100ms.

## Features

- Prints "DUCK" every 100 milliseconds
- Shows a counter for each duck printed
- Graceful shutdown with Ctrl+C
- Displays total duck count on exit

## Installation

```bash
cd code/app
npm install
```

## Usage

Start the DUCK printer with default settings (100ms interval):
```bash
npm start
```

### Command Line Options

- `--fast` - Print every 50ms (faster mode)
- `--slow` - Print every 200ms (slower mode)
- `--timestamp` - Include ISO timestamps
- `--no-colors` - Disable ANSI colors

### NPM Scripts

```bash
npm run start      # Normal speed (100ms)
npm run fast       # Fast mode (50ms)
npm run slow       # Slow mode (200ms)
npm run timestamp  # With timestamps
npm run minimal    # No colors
```

Or run directly with options:
```bash
node index.js --fast --timestamp
```

## Output Examples

### Default Mode
```
🦆 Starting DUCK printer app...
Interval: 100ms
Press Ctrl+C to stop
---
[0001] DUCK
[0002] DUCK
[0003] DUCK
...
```

### Fast Mode with Timestamps
```
🦆 Starting DUCK printer app...
Interval: 50ms (fast mode)
Press Ctrl+C to stop
---
[2026-02-01T20:47:00.123Z] [0001] DUCK
[2026-02-01T20:47:00.173Z] [0002] DUCK
...
```

### Shutdown Stats
When you press `Ctrl+C`, you'll see:
```
---
🦆 DUCK printer stopped!
Total ducks: 127
Runtime: 12.75 seconds
Average: 10.0 ducks/second
```

## Development

Run in development mode:
```bash
npm run dev
```