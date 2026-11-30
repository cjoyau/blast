import createPreset from 'conventional-changelog-conventionalcommits';

export default createPreset({
  ignoreCommits: /^(?:chore|fix)\((?:deps(?:-dev)?|release)\)!?:/,
  types: [
    { type: 'feat', section: '✨ Features' },
    { type: 'fix', section: '🐛 Bug Fixes' },
    { type: 'secu', section: '🔒️ Security' },
    { type: 'perf', section: '⚡️ Performance' },
    { type: 'revert', section: '⏪️ Reverts' },
    { type: 'deprecated', section: '🗑️ Deprecated' },
    { type: 'removed', section: '🔥 Removed' },
    { type: 'refactor', section: '♻️ Code Refactoring' },
    { type: 'docs', section: '📝 Documentation' },
    { type: 'style', section: '🎨 Styles' },
    { type: 'test', section: '✅ Tests' },
    { type: 'build', section: '🔨 Builds' },
    { type: 'ci', section: '👷 Continuous Integrations' },
    { type: 'chore', section: '🔧 Chores' },
    { type: 'other', section: 'Other' },
  ],
});
