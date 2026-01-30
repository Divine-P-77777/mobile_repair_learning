const fs = require('fs');
const path = require('path');

const outDir = path.join(__dirname, '../frontend/out');

function walk(dir) {
    fs.readdirSync(dir).forEach(file => {
        let fullPath = path.join(dir, file);
        if (fs.lstatSync(fullPath).isDirectory()) {
            walk(fullPath);
        } else if (fullPath.endsWith('.html') || fullPath.endsWith('.js') || fullPath.endsWith('.css')) {
            let content = fs.readFileSync(fullPath, 'utf8');
            // Replace /_next/ with _next/ to make paths relative
            // Replace all absolute paths starting with /_next/ to _next/
            let fixedContent = content.replace(/(?<=href=|src=)"\/(\s*)_next\//g, '"$1_next/');
            // Also fix favicon and other root assets
            fixedContent = fixedContent.replace(/"\/favicon.ico"/g, '"favicon.ico"');
            fixedContent = fixedContent.replace(/"\/icon.png"/g, '"icon.png"');

            if (content !== fixedContent) {
                fs.writeFileSync(fullPath, fixedContent, 'utf8');
                console.log(`Fixed paths in: ${path.relative(outDir, fullPath)}`);
            }
        }
    });
}

console.log('Fixing paths in static export for Electron...');
walk(outDir);
console.log('Path fixing complete.');
