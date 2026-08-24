import { parseCommand } from './src/engine/nlp/intentParser.ts';

const commands = [
  "Add milk",
  "I need apples",
  "I want to buy bananas",
  "Add bananas to my list",
  "Remove milk from my list",
  "Add 2 bottles of water",
  "Buy 5 oranges",
  "Find me organic apples",
  "Find toothpaste under $5"
];

for (const cmd of commands) {
  console.log(`\nCommand: "${cmd}"`);
  console.log(JSON.stringify(parseCommand(cmd, 'en-US'), null, 2));
}
