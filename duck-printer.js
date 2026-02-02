#!/usr/bin/env node

console.log('Starting DUCK printer... (Press Ctrl+C to stop)');

// Print DUCK every 100ms
setInterval(() => {
    console.log('DUCK');
}, 100);