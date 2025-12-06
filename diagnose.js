const fs = require('fs');
const path = require('path');

console.log(' DIAGNOSTIC CHECK');
console.log('===================');

const viewsPath = path.join(__dirname, 'views');
console.log(' Views path:', viewsPath);
console.log('Exists:', fs.existsSync(viewsPath));

if (fs.existsSync(viewsPath)) {
    const files = fs.readdirSync(viewsPath);
    console.log('\n Files found:');
    files.forEach(file => {
        const filePath = path.join(viewsPath, file);
        const exists = fs.existsSync(filePath);
        const size = exists ? fs.statSync(filePath).size : 0;
        console.log(`  ${file} - ${size} bytes - Exists: ${exists}`);
        
        if (exists && size > 0) {
            const content = fs.readFileSync(filePath, 'utf8');
            console.log(`    First 50 chars: ${content.substring(0, 50)}...`);
        }
    });
}

console.log('\n Diagnostic complete');
