import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

export const amendSourceKey = 'str0yka.amendSource';

export const queryGit = (args, executable = 'git') => {
  const result = spawnSync(executable, args, { encoding: 'utf8' });
  if (result.error !== undefined) {
    throw result.error;
  }
  return result.status === 0 ? result.stdout.trimEnd() : null;
};

export const readCommentPrefix = () => {
  const comment = queryGit(['config', '--get-regexp', '^core\\.comment(char|string)$'])
    ?.split(/\r?\n/u)
    .at(-1)
    ?.replace(/^\S+ /u, '');
  return comment === undefined || comment === 'auto' ? '#' : comment;
};

export const readContinuingReword = (git) => {
  const donePath = git(['rev-parse', '--path-format=absolute', '--git-path', 'rebase-merge/done']);
  if (donePath === null) {
    return null;
  }

  let done;
  try {
    done = readFileSync(donePath, 'utf8');
  } catch (error) {
    if (error.code === 'ENOENT') {
      return null;
    }
    throw error;
  }

  const lastInstruction = done.trimEnd().split(/\r?\n/u).at(-1).trimStart();
  const abbreviatedSource = /^(?:r|reword)[ \t]+([a-f0-9]{4,64})(?:\s|$)/u.exec(lastInstruction)?.[1];
  if (abbreviatedSource === undefined) {
    return null;
  }

  const source = git(['rev-parse', '--verify', 'REBASE_HEAD^{commit}']);
  return source?.startsWith(abbreviatedSource) ? source : null;
};
