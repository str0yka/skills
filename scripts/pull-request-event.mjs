import { readFileSync } from 'node:fs';

export const readPullRequest = () => {
  const eventPath = process.env.GITHUB_EVENT_PATH;
  if (!eventPath) {
    throw new Error('GITHUB_EVENT_PATH must point to a pull request event');
  }

  const pullRequest = JSON.parse(readFileSync(eventPath, 'utf8'))?.pull_request;
  if (typeof pullRequest !== 'object' || pullRequest === null || Array.isArray(pullRequest)) {
    throw new Error('the event must contain a pull_request object');
  }

  return pullRequest;
};
