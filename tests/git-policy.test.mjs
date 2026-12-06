import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import {
  cpSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const repository = fileURLToPath(new URL('../', import.meta.url));
const originalBranch = 'issue/12-original';
const original = `${originalBranch} 🍚`;
const current = 'issue/13-current 🍚';
const standardEnv = {
  ...process.env,
  GIT_CONFIG_GLOBAL: 'NUL',
  GIT_CONFIG_NOSYSTEM: '1',
  GIT_EDITOR: ':',
  GIT_SEQUENCE_EDITOR: ':',
  HUSKY: '',
  CI: '',
  NODE_ENV: ''
};

const fixture = (context) => {
  const checkout = mkdtempSync(join(tmpdir(), "str0yka's Git "));
  context.after(() => rmSync(checkout, { recursive: true, force: true }));
  for (const path of ['scripts', 'commitlint.config.mjs', 'package.json']) {
    cpSync(join(repository, path), join(checkout, path), { recursive: true });
  }
  cpSync(join(repository, '.husky'), join(checkout, '.husky'), {
    recursive: true, filter: (path) => path !== join(repository, '.husky', '_')
  });
  symlinkSync(join(repository, 'node_modules'), join(checkout, 'node_modules'), 'junction');

  const command = (executable, args, env = {}) =>
    spawnSync(executable, args, {
      cwd: checkout, env: { ...standardEnv, ...env }, encoding: 'utf8'
    });
  const resultOutput = (result) => `${result.stdout}\n${result.stderr}`;
  const successful = (result) => {
    assert.ifError(result.error);
    assert.equal(result.status, 0, resultOutput(result));
    return result.stdout.trimEnd();
  };
  const failed = (result, diagnostic) => {
    assert.ifError(result.error);
    assert.notEqual(result.status, 0, resultOutput(result));
    assert.match(resultOutput(result), diagnostic);
  };
  const rawGit = (...args) => successful(command('git', args));
  const powershellGit = (args, env = {}) => {
    const encoded = Buffer.from(JSON.stringify(args), 'utf8').toString('base64');
    const script = [
      "$ErrorActionPreference = 'Stop'",
      '[Console]::OutputEncoding = [Text.UTF8Encoding]::new($false)',
      '& .\\scripts\\use-git-wrapper.ps1',
      `$arguments = [Text.Encoding]::UTF8.GetString([Convert]::FromBase64String('${encoded}')) | ConvertFrom-Json`,
      'git @arguments',
      'exit $LASTEXITCODE'
    ].join('\n');
    return command(
      'powershell.exe',
      ['-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', '-EncodedCommand',
        Buffer.from(script, 'utf16le').toString('base64')],
      env
    );
  };
  const write = (file, contents) => writeFileSync(join(checkout, file), contents, 'utf8');
  const commitFile = (file, contents, subject, body) => {
    write(file, contents);
    rawGit('add', '--', file);
    const message = body === undefined ? ['-m', subject] : ['-m', subject, '-m', body];
    rawGit('commit', ...message);
  };

  rawGit('init', '-b', 'main');
  rawGit('config', 'user.name', 'Git policy tests');
  rawGit('config', 'user.email', 'git-policy@example.test');
  rawGit('config', 'i18n.commitEncoding', 'UTF-8');
  successful(command(process.execPath, ['scripts/install-hooks.mjs']));
  assert.equal(rawGit('config', '--get', 'core.hooksPath'), '.husky/_');

  write('edit message.mjs', [
    "import { readFileSync, writeFileSync } from 'node:fs';",
    'const file = process.argv[2];',
    'const message = readFileSync(file, "utf8");',
    'writeFileSync(".git/editor-called", "yes");',
    'if (process.env.TEST_EDITOR_FAIL === "1") process.exit(2);',
    'writeFileSync(file, message.replace(/^[^\\r\\n]+/u, () => process.env.TEST_SUBJECT));'
  ].join('\n'));
  write('edit sequence.mjs', [
    "import { readFileSync, writeFileSync } from 'node:fs';",
    'const file = process.argv[2];',
    'const todo = readFileSync(file, "utf8");',
    'writeFileSync(file, todo.replace(/^(pick|p) /mu, process.env.TEST_REWORD + " "));'
  ].join('\n'));

  return {
    checkout,
    write,
    successful,
    failed,
    rawGit,
    powershellGit,
    commitFile,
    head: () => rawGit('rev-parse', 'HEAD'),
    subject: (ref = 'HEAD') => rawGit('show', '-s', '--format=%s', ref),
    body: (ref = 'HEAD') => rawGit('show', '-s', '--format=%b', ref),
    editor: 'node "edit message.mjs"',
    sequenceEditor: 'node "edit sequence.mjs"'
  };
};

const startRebase = (repo, { conflict = false, action = 'reword', subject }) => {
  repo.commitFile('base.txt', 'base\n', 'chore: initialize');
  repo.rawGit('switch', '-c', originalBranch);
  repo.commitFile('base.txt', 'topic\n', 'feat: add topic changes', 'Keep the original body.');
  repo.commitFile('tail.txt', 'next\n', 'docs: keep subsequent commit', 'Keep the next body.');
  repo.rawGit('switch', 'main');
  repo.commitFile(conflict ? 'base.txt' : 'main.txt', 'main\n', 'feat: advance main');
  repo.rawGit('switch', originalBranch);
  const oldHead = repo.head();
  const env = {
    GIT_EDITOR: repo.editor,
    GIT_SEQUENCE_EDITOR: repo.sequenceEditor,
    TEST_REWORD: action,
    TEST_SUBJECT: subject
  };
  const result = repo.powershellGit(['rebase', '-i', 'main'], env);
  return { env, oldHead, result };
};

test('a normal commit uses the current branch and rejects an invalid message', (context) => {
  const repo = fixture(context);
  repo.commitFile('base.txt', 'base\n', 'chore: initialize');
  repo.rawGit('switch', '-c', originalBranch);
  repo.commitFile('topic.txt', 'topic\n', 'feat: add topic changes');
  repo.rawGit('switch', '-c', 'issue/13-current');

  const message = 'docs: keep "quoted words" and C:\\Some path';
  repo.successful(repo.powershellGit(['-C', '', 'commit', '--allow-empty', '-m', message]));
  assert.equal(repo.subject(), `${current} ${message}`);
  repo.rawGit('switch', '-c', 'issue/73-review');
  repo.rawGit('commit', '--allow-empty', '-m', 'main 🍚 docs: copied title');
  assert.equal(repo.subject(), 'issue/73-review 🍚 docs: copied title');
  const head = repo.head();
  repo.failed(repo.powershellGit(['commit', '--allow-empty', '-m', 'invalid text']), /type-empty/u);
  assert.equal(repo.head(), head);
});

test('amend without an edit, cherry-pick, and rebase preserve the original prefix', (context) => {
  const repo = fixture(context);
  repo.commitFile('base.txt', 'base\n', 'chore: initialize');
  repo.rawGit('switch', '-c', originalBranch);
  repo.commitFile('topic.txt', 'topic\n', 'feat: add topic changes');
  const expected = `${original} feat: add topic changes`;
  repo.rawGit('switch', '-c', 'issue/13-current');
  repo.successful(repo.powershellGit(['commit', '--amend', '--no-edit']));
  assert.equal(repo.subject(), expected);
  repo.rawGit('commit', '--amend', '--no-edit');
  assert.equal(repo.subject(), expected);
  repo.rawGit('switch', '-c', 'issue/14-test', 'main');
  repo.successful(repo.powershellGit(['cherry-pick', originalBranch]));
  assert.equal(repo.subject(), expected);
  repo.rawGit('switch', 'main');
  repo.commitFile('main.txt', 'main\n', 'feat: advance main');
  repo.rawGit('switch', originalBranch);
  const oldHead = repo.head();
  repo.successful(repo.powershellGit(['rebase', 'main']));
  assert.equal(repo.subject(), expected);
  assert.notEqual(repo.head(), oldHead);

  repo.rawGit('switch', '-c', 'issue/15-conflict', 'main');
  repo.commitFile('topic.txt', 'different topic\n', 'docs: change topic');
  repo.failed(repo.powershellGit(['cherry-pick', originalBranch]), /CONFLICT/u);
  repo.write('topic.txt', 'resolution\n');
  repo.rawGit('add', 'topic.txt');
  repo.successful(repo.powershellGit(['cherry-pick', '--continue']));
  assert.equal(repo.subject(), expected);
});

test('amend restores a removed or replaced prefix with one rewrite per call', (context) => {
  const repo = fixture(context);
  repo.commitFile('base.txt', 'base\n', 'chore: initialize');
  repo.rawGit('switch', '-c', originalBranch);
  repo.commitFile('topic.txt', 'topic\n', 'feat: add topic changes');
  repo.rawGit('switch', '-c', 'issue/13-current');

  for (const [prefix, subject] of [
    ['', 'docs: describe "amend"'],
    [`${current} `, 'fix(git): preserve UTF-8 text café']
  ]) {
    const old = repo.head();
    const previousReflog = repo.rawGit('reflog', '--format=%H');
    repo.successful(repo.powershellGit([
      '-c', 'commit.gpgSign=false', 'commit', '-m', prefix + subject, '--amend', '-m', 'New body.'
    ]));
    assert.equal(repo.subject(), `${original} ${subject}`);
    assert.equal(repo.body(), 'New body.');
    const currentReflog = repo.rawGit('reflog', '--format=%H');
    assert.equal(currentReflog, `${repo.head()}\n${previousReflog}`);
    assert.notEqual(repo.head(), old);
  }

  const head = repo.head();
  repo.failed(repo.powershellGit(['commit', '--amend', '-m', 'invalid text']), /type-empty/u);
  assert.equal(repo.head(), head);
  repo.failed(repo.powershellGit([
    '-c', `str0yka.amendSource=${repo.rawGit('rev-parse', 'HEAD^')}`,
    'commit', '--allow-empty', '-m', 'docs: use a stale source'
  ]), /amend source no longer matches HEAD/u);
  assert.equal(repo.head(), head);
});

for (const conflict of [false, true]) {
  for (const [change, prefix] of [['removal', ''], ['replacement', `${current} `]]) {
    test(`reword restores prefix ${change}${conflict ? ' after a conflict' : ''}`, (context) => {
      const repo = fixture(context);
      const subject = 'docs: keep the "new" heading';
      const action = conflict && change === 'replacement' ? 'r' : 'reword';
      const { env, oldHead, result } = startRebase(repo, { conflict, action, subject: prefix + subject });
      if (conflict) {
        repo.failed(result, /CONFLICT/u);
        assert.equal(repo.subject('REBASE_HEAD'), `${original} feat: add topic changes`);
        repo.write('base.txt', 'resolution\n');
        repo.rawGit('add', 'base.txt');
        repo.successful(repo.powershellGit(['-c', `core.editor=${repo.editor}`, 'rebase', '--continue'], {
          ...env, GIT_EDITOR: undefined
        }));
      } else {
        repo.successful(result);
      }

      assert.notEqual(repo.head(), oldHead);
      assert.equal(repo.subject('HEAD^'), `${original} ${subject}`);
      assert.equal(repo.body('HEAD^'), 'Keep the original body.');
      assert.equal(repo.subject(), `${original} docs: keep subsequent commit`);
      assert.equal(repo.body(), 'Keep the next body.');
      assert.equal(repo.rawGit('rev-list', '--count', 'main..HEAD'), '2');
    });
  }
}

test('rebase --continue stops for a failing editor or invalid reword and allows a retry', (context) => {
  const repo = fixture(context);
  const { env, result } = startRebase(repo, { conflict: true, subject: 'invalid text' });
  repo.failed(result, /CONFLICT/u);
  const head = repo.head();
  repo.write('base.txt', 'resolution\n');
  repo.rawGit('add', 'base.txt');

  const editorFailure = repo.powershellGit(['rebase', '--continue'], { ...env, TEST_EDITOR_FAIL: '1' });
  repo.failed(editorFailure, /problem with the editor/u);
  assert.doesNotMatch(editorFailure.stderr, /type-empty/u);
  assert.equal(repo.head(), head);
  repo.failed(repo.powershellGit(['rebase', '--continue'], env), /type-empty/u);
  assert.equal(repo.head(), head);
  assert.equal(repo.subject('REBASE_HEAD'), `${original} feat: add topic changes`);

  repo.successful(repo.powershellGit(['rebase', '--continue'], { ...env, TEST_SUBJECT: 'docs: retry' }));
  assert.equal(repo.subject('HEAD^'), `${original} docs: retry`);
});

test('a regular pick after a conflict skips prefix restoration', (context) => {
  const repo = fixture(context);
  const replacement = `${current} docs: use the editor input`;
  const { env, result } = startRebase(repo, { conflict: true, action: 'pick', subject: replacement });
  repo.failed(result, /CONFLICT/u);
  repo.write('base.txt', 'resolution\n');
  repo.rawGit('add', 'base.txt');

  repo.successful(repo.powershellGit(['rebase', '--continue'], env));
  assert.equal(readFileSync(join(repo.checkout, '.git/editor-called'), 'utf8'), 'yes');
  assert.equal(repo.subject('HEAD^'), replacement);
});
