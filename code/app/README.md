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

Start the DUCK printer:
```bash
npm start
```

Or run directly:
```bash
node index.js
```

## Output Example

```
🦆 Starting DUCK printer app...
Press Ctrl+C to stop
---
[0001] DUCK
[0002] DUCK
[0003] DUCK
...
```

Press `Ctrl+C` to stop the application gracefully.

## Development

Run in development mode:
```bash
npm run dev
```