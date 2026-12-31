# Contributing to Blast

Thank you for helping improve Blast. Contributions of all sizes are welcome,
including bug fixes, documentation, tests, accessibility improvements, and
new theme features.

## Before you start

- Search existing issues and pull requests before opening a new one.
- For substantial changes, open an issue first to discuss the scope and
  proposed approach.
- Report suspected security vulnerabilities privately as described in
  [SECURITY.md](SECURITY.md). Do not open a public issue.
- Follow the project's MIT [license](LICENSE) terms.

## Development setup

### Requirements

- Node.js 22.23.4 or later
- npm
- Git

### Install

Clone the repository and install the locked dependencies:

```sh
git clone https://github.com/cjoyau/blast.git
cd blast
npm ci
```

Create a `.env` file for features that require external services:

```dotenv
FORM_ENDPOINT=<your-form-endpoint>
TURNSTILE_SITEKEY=<your-sitekey>
GOOGLE_SITE_VERIFICATION=<your-verification-token>
```

`GOOGLE_SITE_VERIFICATION` is optional. The form and Turnstile values are
needed to exercise those integrations locally.

Start the development server:

```sh
npm run dev
```

The site is normally available at `http://localhost:4321`.

## Project workflow

Keep changes focused and update directly related tests and documentation.
Before editing, inspect nearby components and existing patterns.

Useful commands:

| Command                 | Purpose                                        |
| ----------------------- | ---------------------------------------------- |
| `npm run dev`           | Start the local development server             |
| `npm run test`          | Run the Vitest suite once                      |
| `npm run test:coverage` | Run tests with coverage                        |
| `npm run build`         | Run Astro checks and create a production build |
| `npm run preview`       | Preview a completed production build           |
| `npm run format`        | Format the repository with Prettier            |

Run the focused tests for the area you changed. Run `npm run test`,
`npm run build`, and formatting checks before opening a pull request. The build
includes Astro type and content checks.

## Making changes

### Components and pages

- Prefer existing Astro components, layouts, styles, and aliases over
  duplicating structure.
- Keep components reusable and avoid introducing unrelated dependencies.
- Preserve responsive behavior and keyboard navigation.
- Use semantic HTML, meaningful labels, and visible focus states.
- Do not include content in images when it should be available as text.
- Test both light and dark themes where the change affects presentation.

### Content and internationalization

The project includes multilingual content and translations. When changing
visible text, update every affected translation and content variant rather
than leaving a hard-coded string or partially translated page.

When adding or changing Markdown content, verify the resulting route and
metadata in the development server.

### Styles

The project uses Tailwind CSS 4 and a shared global stylesheet. Follow
existing utility and component patterns and use the configured design tokens
instead of introducing one-off values when a project pattern exists.

### Tests

Tests live under `src/tests/unit`. Add or update tests for behavior that a
change introduces or fixes, especially interactive form behavior and
internationalization utilities. Follow the naming and structure of nearby
tests.

Use the test run that covers your change:

```sh
npm run test -- src/tests/unit/path/to/test.test.ts
```

## Formatting

Prettier is the canonical formatter. Format changes before committing:

```sh
npm run format
```

Do not combine broad formatting changes with an unrelated functional change.
Review `git diff` to ensure generated or unrelated files were not modified.

## Commit messages

Use Conventional Commit messages. The changelog configuration recognizes
these types:

- `feat`: new functionality
- `fix`: bug fix
- `perf`: performance improvement
- `refactor`: code restructuring without a behavior change
- `docs`: documentation
- `test`: tests
- `build`: build system or dependencies
- `ci`: continuous integration
- `chore`: maintenance
- `secu`: security fix
- `revert`: reverted change
- `deprecated`: deprecation
- `removed`: removed functionality
- `style`: code or formatting
- `other`: miscellaneous

Use the optional scope to identify the affected area:

```text
feat(contact): add accessible validation feedback
fix(i18n): preserve translated page titles
docs: add contribution guidelines
```

Keep the subject concise and write it in the imperative mood. Use the commit
body for context or breaking-change details when needed.

## Pull requests

1. Create a branch from the current `main` branch.
2. Make focused commits and keep the pull request limited to one concern.
3. Add or update tests and documentation as appropriate.
4. Run formatting, tests, and the production build.
5. Open the pull request against `main` and describe:
   - the problem or feature
   - the implementation approach
   - how it was tested
   - any configuration or migration requirements
   - screenshots or recordings for visual changes
6. Link related issues and call out breaking changes.

Before requesting review, confirm that:

- [ ] The change follows existing project patterns.
- [ ] Tests pass locally.
- [ ] `npm run build` succeeds.
- [ ] Prettier reports no unformatted changes.
- [ ] Text, labels, and metadata are translated or intentionally shared.
- [ ] Responsive, keyboard, and accessibility behavior were considered.
- [ ] No secrets or local environment files are included.

Maintainers may request changes or ask for additional tests before merging.
