import { readFileSync, writeFileSync } from 'node:fs';

import { prefixCommitMessage, readBranchPrefix } from './commit-policy.mjs';
import { amendSourceKey, queryGit, readCommentPrefix, readContinuingReword } from './git-context.mjs';
import { lintMessage, reportProblems } from './lint-message.mjs';

const readSource = (conflictingReword) => {
  if (conflictingReword !== undefined) {
    if (conflictingReword !== readContinuingReword(queryGit)) {
      throw new Error('the reword source no longer matches REBASE_HEAD');
    }
    return conflictingReword;
  }

  const amendSource = queryGit(['config', '--get', amendSourceKey]);
  if (amendSource === null && process.env.GIT_REFLOG_ACTION !== 'rebase (reword)') {
    return null;
  }

  const head = queryGit(['rev-parse', '--verify', 'HEAD']);
  if (amendSource !== null && amendSource !== head) {
    throw new Error('the amend source no longer matches HEAD');
  }
  return head;
};

try {
  const [messagePath, conflictingReword] = process.argv.slice(2);
  if (messagePath === undefined) {
    throw new Error('missing commit message file');
  }
  const message = readFileSync(messagePath, 'utf8');
  const source = readSource(conflictingReword);
  const comment = readCommentPrefix();
  let corrected = message;
  if (source !== null) {
    const sourceHeader = queryGit(['show', '-s', '--encoding=UTF-8', '--format=%s', source]);
    const branch = readBranchPrefix(sourceHeader ?? '');
    if (branch === null) {
      throw new Error('the source commit has no branch prefix');
    }
    corrected = prefixCommitMessage(message, branch, { restoreOrigin: true, comment });
  }

  const report = await lintMessage(
    corrected.split(/\r?\n/u).filter((line) => !line.startsWith(comment)).join('\n')
  );
  if (!report.valid) {
    reportProblems(report);
    process.exitCode = 1;
  } else if (corrected !== message) {
    writeFileSync(messagePath, corrected, 'utf8');
  }
} catch (error) {
  console.error(`str0yka: ${error.message}`);
  process.exitCode = 1;
}
