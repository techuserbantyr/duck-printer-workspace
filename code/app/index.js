#!/usr/bin/env node

/**
 * DUCK Printer App
 * Prints "DUCK" to console every 100ms with enhanced features
 */

const args = process.argv.slice(2);
const interval = args.includes('--fast') ? 50 : args.includes('--slow') ? 200 : 100;
const showTimestamp = args.includes('--timestamp');
const showColors = !args.includes('--no-colors');

// ANSI color codes
const colors = {
    yellow: '\x1b[33m',
    cyan: '\x1b[36m',
    green: '\x1b[32m',
    reset: '\x1b[0m'
};

console.log(`${showColors ? colors.yellow : ''}🦆 Starting DUCK printer app...${showColors ? colors.reset : ''}`);
console.log(`Interval: ${interval}ms${args.includes('--fast') ? ' (fast mode)' : args.includes('--slow') ? ' (slow mode)' : ''}`);
console.log('Press Ctrl+C to stop');
console.log('---');

let duckCount = 0;
const startTime = Date.now();

// Print DUCK every interval
const duckInterval = setInterval(() => {
    duckCount++;
    const timestamp = showTimestamp ? `[${new Date().toISOString()}] ` : '';
    const countStr = `[${duckCount.toString().padStart(4, '0')}]`;
    const duckStr = showColors ? `${colors.cyan}DUCK${colors.reset}` : 'DUCK';
    
    console.log(`${timestamp}${countStr} ${duckStr}`);
}, interval);

// Handle graceful shutdown
process.on('SIGINT', () => {
    const endTime = Date.now();
    const duration = ((endTime - startTime) / 1000).toFixed(2);
    
    console.log('\n---');
    console.log(`${showColors ? colors.green : ''}🦆 DUCK printer stopped!${showColors ? colors.reset : ''}`);
    console.log(`Total ducks: ${duckCount}`);
    console.log(`Runtime: ${duration} seconds`);
    console.log(`Average: ${(duckCount / parseFloat(duration)).toFixed(1)} ducks/second`);
    
    clearInterval(duckInterval);
    process.exit(0);
});

process.on('SIGTERM', () => {
    clearInterval(duckInterval);
    process.exit(0);
});