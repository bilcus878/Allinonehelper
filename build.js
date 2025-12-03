const fs = require('fs');
const path = require('path');

// Tampermonkey header from original file
const tampermonkeyHeader = `// ==UserScript==
// @name         Allinone helper
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  Allinone helper saving your sleep shedule
// @match        https://*.travian.com/*
// @match        http://*.travian.com/*
// @run-at       document-body
// @grant        none
// ==/UserScript==

`;

console.log('Building Allinone helper...');

// Read all source files and concatenate them
const srcDir = path.join(__dirname, 'src');

function readModulesInOrder() {
    const modules = [
        // Data modules
        'data/buildingCosts.js',
        'data/constants.js',

        // Core modules
        'core/state.js',
        'core/bot.js',

        // Game modules
        'game/villageManager.js',
        'game/buildingParser.js',
        'game/resourceManager.js',

        // UI modules
        'ui/panel.js',

        // Utils modules
        'utils/helpers.js',

        // Main entry
        'index.js'
    ];

    let combinedCode = '';

    for (const modulePath of modules) {
        const fullPath = path.join(srcDir, modulePath);
        if (fs.existsSync(fullPath)) {
            const content = fs.readFileSync(fullPath, 'utf8');
            combinedCode += content + '\n';
        } else {
            console.warn(`Warning: Module not found: ${modulePath}`);
        }
    }

    return combinedCode;
}

// Build the final script
const moduleCode = readModulesInOrder();
const finalScript = tampermonkeyHeader + '\n(function() {\n    \'use strict\';\n\n    console.log(\'Bot v2: Script nacten, inicializuji...\');\n\n' + moduleCode + '\n})();\n';

// Ensure dist directory exists
const distDir = path.join(__dirname, 'dist');
if (!fs.existsSync(distDir)) {
    fs.mkdirSync(distDir, { recursive: true });
}

// Write to dist
const outputPath = path.join(distDir, 'Allinonehelper.js');
fs.writeFileSync(outputPath, finalScript, 'utf8');

// Count lines
const lineCount = finalScript.split('\n').length;

console.log(`Build complete!`);
console.log(`Output: ${outputPath}`);
console.log(`Total lines: ${lineCount}`);
console.log(`Expected: 3400 lines`);

if (lineCount < 3390 || lineCount > 3410) {
    console.warn(`WARNING: Line count mismatch! Expected ~3400, got ${lineCount}`);
}
