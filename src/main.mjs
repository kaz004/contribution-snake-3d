import fs from 'node:fs';
import path from 'node:path';
import { getCalendar } from './github.mjs';
import { render } from './snake.mjs';

const input = (name) => process.env[`INPUT_${name.toUpperCase()}`]?.trim() || undefined;

try {
  const user = input('username') ?? process.env.GITHUB_REPOSITORY_OWNER;
  const token = input('token') ?? process.env.GITHUB_TOKEN;
  if (!user) throw new Error('Set the "username" input');
  if (!token) throw new Error('Set the "token" input');
  const out = path.resolve(input('output') ?? 'dist');
  const art = render(await getCalendar(user, token), { snake: input('snake'), title: input('title'), subtitle: input('subtitle') });
  fs.mkdirSync(out, { recursive: true });
  for (const theme of ['dark', 'light']) fs.writeFileSync(path.join(out, `snake-${theme}.svg`), art[theme]);
  console.log(`Drew ${user}'s snake: ${art.total} contributions, ${art.seconds} seconds long, saved in ${out}`);
} catch (error) {
  console.log(`::error::${error.message}`);
  process.exitCode = 1;
}
