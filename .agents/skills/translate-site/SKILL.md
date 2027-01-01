---
name: translate-site
description: Translate the Blast Astro site into another language, including UI labels, blog posts, regulatory pages, tests, assets, and validation.
---

# Translate the site

Use this skill when asked to add or update a site translation. The English and French translations in this repository are the reference implementations.

## Determine the target

- Ask for the target language if it is not explicit.
- The locale folder and `code` export must both be exactly two lowercase characters (for example, `it`).
- Choose the matching regional BCP 47 tag for `intl` (for example, `it-IT` or `pt-BR`).
- If the requested language has multiple relevant regional variants, ask which variant to use before translating.
- Treat `src/i18n/translations/en.ts` and `src/content/{blog,regulatory}/en` as the source of truth.

## Add UI translations

1. Read `src/i18n/translations/en.ts`, `src/i18n/translation.ts`, and the French example.
2. Create `src/i18n/translations/<code>.ts`.
3. Export `code` and `intl`, then export `labels` with the same structure and types as English.
4. Translate every user-facing string.
5. Preserve:
   - all keys and nesting;
   - array lengths and item order;
   - IDs, numeric values, booleans, URLs, email addresses, and code-like values;
   - brand names and product names;
   - placeholders such as `[Company Name]`;
   - HTML markup and embedded tags;
   - punctuation and apostrophes appropriate to the target language.

Do not invent missing keys or change the shape of `Translation`. Keep proper nouns and identifiers unchanged unless they are genuinely user-facing names.

## Add translated content

Create the locale directories under `src/content/blog/<code>` and `src/content/regulatory/<code>`.

For every English blog post:

- Translate frontmatter `title`, `description`, `author`, and `category`.
- Preserve `pubDate` exactly.
- Keep the English filename as the canonical slug and use the same filename in every locale.
- Translate headings, prose, image alt text, and explanatory comments in code fences.
- Preserve code syntax, identifiers, string literals, URLs, and fenced-language markers.
- Preserve the document structure and relative links.
- If a post references a local SVG or another image, copy it into the target locale and translate visible text. Keep the English asset filename and reference that same filename from the localized post. If the asset contains no translatable text, copy it unchanged.

For every English regulatory page:

- Translate frontmatter and all prose.
- Preserve the document structure, placeholders, links, link targets, Markdown emphasis, and `<br />`.
- Translate link labels, but keep link destinations unchanged.

Use the English filename for each localized blog post and for every blog asset referenced by it.

## Update tests

Update `src/tests/unit/i18n/utils.test.ts` for the new locale:

- add it to the expected `locales` and `ogLocales`;
- add it to the static paths expectation in locale order;
- verify `getLabels` returns a distinct translation;
- import the locale in the all-key and array-length checks;
- add the locale to `getNextLocale` cycle expectations;
- add the locale to the date-format test with the exact expected localized date.

The locale is discovered automatically from `src/i18n/translations/*.ts`; do not add a separate Astro config entry.

## Validate

1. Run the targeted i18n test:

   ```sh
   npm test -- src/tests/unit/i18n/utils.test.ts
   ```

2. Format only the files changed for the translation:

   ```sh
   npx prettier --write <changed-files>
   ```

3. Run the full build:

   ```sh
   npm run build
   ```

4. Review `git diff` and confirm:
   - every English UI key has a target translation;
   - every English blog and regulatory document has a target counterpart;
   - localized blog filenames match the English filename;
   - array lengths and item order match;
   - links, code fences, identifiers, URLs, and placeholders are unchanged;
   - localized assets are referenced from the matching translated document;
   - the CSP hash update produced by the build is intentional.

Do not silently omit a source document or leave English fallback text in user-facing fields. If source content and the target language require a deliberate exception, explain it in the final response.
