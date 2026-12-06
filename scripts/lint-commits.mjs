import { execFileSync } from 'node:child_process';

import { lintMessage, reportProblems } from './lint-message.mjs';
import { readPullRequest } from './pull-request-event.mjs';

const shaPattern = /^[0-9a-f]{40}$/u;

try {
  const { base, head } = readPullRequest();
  const baseSha = base?.sha;
  const headSha = head?.sha;
  if (
    typeof baseSha !== 'string' || !shaPattern.test(baseSha) ||
    typeof headSha !== 'string' || !shaPattern.test(headSha)
  ) {
    throw new Error('the pull request event must contain full base and head commit SHAs');
  }

  const range = `${baseSha}..${headSha}`;
  const history = execFileSync(
    'git',
    ['log', '--no-show-signature', '--encoding=UTF-8', '-z', '--format=%H%x00%B', range, '--'],
    { encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 }
  ).split('\0');

  let count = 0;
  for (let index = 0; index < history.length - 1; index += 2) {
    const sha = history[index];
    const message = history[index + 1];
    const report = await lintMessage(message);
    count += 1;
    if (!report.valid) {
      console.error(`invalid commit ${sha}`);
      reportProblems(report);
      process.exitCode = 1;
    }
  }

  console.log(`checked ${count} commits in ${range}`);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
