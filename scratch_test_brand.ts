import { parseCommand } from './src/engine/nlp/intentParser.ts';

const cmds = [
  "Find milk by Horizon",
  "Find toothpaste brand Colgate"
];

for (const cmd of cmds) {
  console.log(JSON.stringify(parseCommand(cmd, 'en-US'), null, 2));
}
