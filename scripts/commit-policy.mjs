export const branchPattern = /^(?:main|issue\/[1-9]\d*-[a-z0-9]+(?:-[a-z0-9]+)*)$/u;

const prefixPattern = /^([^:\s]+) 🍚 /u;
export const headerPattern = /^\S+ 🍚 (\w+)(?:\(([^)\r\n]+)\))?!?: (.+)$/u;
export const breakingHeaderPattern = /^\S+ 🍚 (\w+)(?:\(([^)\r\n]+)\))?!: (.+)$/u;

export const readBranchPrefix = (header) => prefixPattern.exec(header)?.[1] ?? null;

export const prefixCommitMessage = (message, branch, { replacePrefix = false, comment = '#' } = {}) => {
  const header = [...message.matchAll(/[^\r\n]+/gu)]
    .find(([line]) => line.trim().length > 0 && !line.startsWith(comment));
  const prefix = prefixPattern.exec(header?.[0] ?? '');
  if (prefix !== null && (!replacePrefix || prefix[1] === branch)) {
    return message;
  }
  if (!branchPattern.test(branch ?? '')) {
    throw new Error('use main or issue/<number>-<lowercase-kebab-slug> before committing');
  }

  const branchPrefix = `${branch} 🍚 `;
  if (header === undefined) {
    return `${branchPrefix}\n${message}`;
  }
  const start = header.index;
  return message.slice(0, start) + branchPrefix + message.slice(start + (prefix?.[0].length ?? 0));
};
