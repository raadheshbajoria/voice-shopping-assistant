import { parseCommand } from './src/engine/nlp/intentParser.ts';

console.log('Spanish:');
console.log(JSON.stringify(parseCommand('agregar leche', 'es-ES'), null, 2));

console.log('Hindi:');
console.log(JSON.stringify(parseCommand('दूध जोड़ो', 'hi-IN'), null, 2));
