#!/usr/bin/env node

/**
 * DUCK Printer App
 * Prints "DUCK" to console every 100ms
 */

console.log('🦆 Starting DUCK printer app...');
console.log('Press Ctrl+C to stop');
console.log('---');

let duckCount = 0;

// Print DUCK every 100ms
const duckInterval = setInterval(() => {
    duckCount++;
    console.log(`[${duckCount.toString().padStart(4, '0')}] DUCK`);
}, 100);

// Handle graceful shutdown
process.on('SIGINT', () => {
    console.log('\n---');
    console.log(`🦆 DUCK printer stopped after ${duckCount} ducks!`);
    clearInterval(duckInterval);
    process.exit(0);
});

process.on('SIGTERM', () => {
    clearInterval(duckInterval);
    process.exit(0);
});