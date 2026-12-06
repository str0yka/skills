import { branchPattern, readBranchPrefix } from './commit-policy.mjs';
import { lintMessage, reportProblems } from './lint-message.mjs';
import { readPullRequest } from './pull-request-event.mjs';

try {
  const { head, title, body } = readPullRequest();
  const branch = head?.ref;
  if (typeof branch !== 'string' || !branch.startsWith('issue/') || !branchPattern.test(branch)) {
    throw new Error('use an issue/<number>-<lowercase-kebab-slug> source branch');
  }
  if (typeof title !== 'string' || /[\r\n]/u.test(title) || readBranchPrefix(title) !== branch) {
    throw new Error('the pull request title must be a single line starting with "<source branch> 🍚 "');
  }

  const report = await lintMessage(title);
  if (!report.valid) {
    console.error('invalid pull request title');
    reportProblems(report);
    process.exitCode = 1;
  }

  const issueNumber = /^issue\/([1-9]\d*)-/u.exec(branch)[1];
  const closingLine = `Closes #${issueNumber}`;
  if (typeof body !== 'string' || !body.split(/\r?\n/u).includes(closingLine)) {
    console.error(`include a line with "${closingLine}" in the pull request description`);
    process.exitCode = 1;
  }

  if (process.exitCode === undefined) {
    console.log('pull request branch, title, and issue reference are valid');
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
