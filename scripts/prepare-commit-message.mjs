import { readFileSync, writeFileSync } from 'node:fs';

import { prefixCommitMessage } from './commit-policy.mjs';
import { amendSourceKey, queryGit, readCommentPrefix } from './git-context.mjs';

try {
  const messagePath = process.argv[2];
  if (messagePath === undefined) {
    throw new Error('missing commit message file');
  }

  if (queryGit(['config', '--get', amendSourceKey]) === null) {
    const message = readFileSync(messagePath, 'utf8');
    const branch = queryGit(['symbolic-ref', '--quiet', '--short', 'HEAD']);
    const prepared = prefixCommitMessage(message, branch, { comment: readCommentPrefix() });
    if (prepared !== message) {
      writeFileSync(messagePath, prepared, 'utf8');
    }
  }
} catch (error) {
  console.error(`str0yka: ${error.message}`);
  process.exitCode = 1;
}
