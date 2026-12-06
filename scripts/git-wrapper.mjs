import { spawnSync } from 'node:child_process';
import { realpathSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { amendSourceKey, queryGit, readContinuingReword } from './git-context.mjs';

const globalOptionsWithValue = new Set([
  '-C', '-c', '--git-dir', '--work-tree', '--namespace', '--config-env', '--attr-source'
]);
const commitOptionsWithValue = new Set([
  '--author', '--cleanup', '--date', '--file', '--fixup', '--message',
  '--pathspec-from-file', '--reedit-message', '--reuse-message', '--squash', '--template', '--trailer'
]);

const commandIndex = (args) => {
  let index = 0;
  while (args[index]?.startsWith('-')) {
    index += globalOptionsWithValue.has(args[index]) ? 2 : 1;
  }
  return index;
};

const requestsAmend = (args) => {
  let amend = false;
  for (let index = 0; index < args.length; index += 1) {
    const option = args[index];
    if (option === '--') {
      break;
    }
    if (option === '--amend' || option === '--no-amend') {
      amend = option === '--amend';
    }
    if (commitOptionsWithValue.has(option) || /^-[^-FCcmtS]*[FCcmt]$/u.test(option)) {
      index += 1;
    }
  }
  return amend;
};

const run = (executable, args, env = process.env) => {
  const result = spawnSync(executable, args, { env, stdio: 'inherit' });
  if (result.error !== undefined) {
    throw result.error;
  }
  return result.status ?? 1;
};

const pathForGitShell = (path) => "'" + path.replaceAll('\\', '/').replaceAll("'", "'\\''") + "'";

const continueRebase = (executable, args, git) => {
  const source = readContinuingReword(git);
  if (source === null) {
    return run(executable, args);
  }

  const editor = git(['var', 'GIT_EDITOR']);
  if (editor === null) {
    return run(executable, args);
  }
  const script = fileURLToPath(import.meta.url);
  return run(executable, args, {
    ...process.env,
    GIT_EDITOR: `${pathForGitShell(process.execPath)} ${pathForGitShell(script)} --edit-reword`,
    STR0YKA_REWORD_EDITOR: editor,
    STR0YKA_REWORD_EXECUTABLE: executable,
    STR0YKA_REWORD_SOURCE: source
  });
};

const editReword = (messagePath) => {
  const {
    STR0YKA_REWORD_EDITOR: editor,
    STR0YKA_REWORD_EXECUTABLE: executable,
    STR0YKA_REWORD_SOURCE: source
  } = process.env;
  const path = resolve(messagePath);
  const git = (args) => queryGit(args, executable);
  const editorEnv = { ...process.env, GIT_EDITOR: editor };
  const status = editor === ':' ? 0 : run(
    executable, ['-c', 'alias.str0yka-message-editor=!' + editor, 'str0yka-message-editor', path], editorEnv
  );
  if (status !== 0) {
    return status;
  }

  if (source !== readContinuingReword(git)) {
    return 0;
  }
  return run(executable, ['hook', 'run', 'commit-msg', '--', path, source]);
};

const runGit = (executable, encodedArgs) => {
  const args = JSON.parse(Buffer.from(encodedArgs, 'base64').toString('utf8'));
  const index = commandIndex(args);
  const leading = args.slice(0, index);
  const command = args[index];
  const options = args.slice(index + 1);
  const amend = command === 'commit' && requestsAmend(options);
  const resume = command === 'rebase' && options.includes('--continue');
  if (!amend && !resume) {
    return run(executable, args);
  }

  const git = (extra) => queryGit([...leading, ...extra], executable);
  const root = git(['rev-parse', '--show-toplevel']);
  const checkout = fileURLToPath(new URL('../', import.meta.url));
  if (root === null || realpathSync(root) !== realpathSync(checkout)) {
    return run(executable, args);
  }

  if (amend) {
    const source = git(['rev-parse', '--verify', 'HEAD']);
    if (source === null) {
      return run(executable, args);
    }
    return run(executable, [...leading, '-c', `${amendSourceKey}=${source}`, ...args.slice(index)]);
  }

  return continueRebase(executable, args, git);
};

try {
  const [first, second] = process.argv.slice(2);
  process.exitCode = first === '--edit-reword' ? editReword(second) : runGit(first, second);
} catch (error) {
  console.error(`str0yka: ${error.message}`);
  process.exitCode = 1;
}
