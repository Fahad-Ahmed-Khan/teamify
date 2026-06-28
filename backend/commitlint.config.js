/** @format */

module.exports = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [
      2,
      'always',
      [
        'build', // Changes that affect the build system or external dependencies (example scopes: gulp, broccoli, npm)
        'ci', // Changes to our CI configuration files and scripts (example scopes: Travis, Circle, BrowserStack, SauceLabs)
        'chore', // Other changes that don't modify src or test files
        'docs', // Documentation only changes
        'feat', // A new feature
        'fix', // A bug fix
        'perf', // A code change that improves performance
        'refactor', // A code change that neither fixes a bug nor adds a feature
        'style', // Changes that do not affect the meaning of the code (white-space, formatting, missing semi-colons, etc)
        'test', // Adding missing tests or correcting existing tests
      ],
    ],
    'subject-case': [
      // Enforce lowercase for commit subject
      2,
      'always',
      'lower-case',
    ],
    'header-max-length': [
      // Limit the length of the commit message header to 72 characters
      2,
      'always',
      100,
    ],
    'scope-empty': [
      // Optional scope, allowing empty scope
      0,
    ],
  },
};
