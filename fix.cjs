const fs = require('fs');
const path = './src/__tests__/intentParser.test.ts';
let content = fs.readFileSync(path, 'utf8');
content = content.replace(/parseCommand\((['"`])(.*?)\1\)/g, "parseCommand($1$2$1, 'en-US')");
fs.writeFileSync(path, content);
console.log('Done');
