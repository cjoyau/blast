# Blast · Blue astro theme

Production-ready theme specially designed for Business, Marketing, SaaS and Startup websites.

[![Build status](https://img.shields.io/github/actions/workflow/status/cjoyau/blast/deploy.yml)](https://github.com/cjoyau/blast/actions/workflows/deploy.yml)
[![Quality gate status](https://sonarcloud.io/api/project_badges/measure?project=cjoyau_blast&metric=alert_status)](https://sonarcloud.io/summary/new_code?id=cjoyau_blast)
[![License](https://img.shields.io/github/license/cjoyau/blast)](./LICENSE)
[![Astro](https://img.shields.io/badge/Astro-7-BC52EE?logo=astro&logoColor=white)](https://astro.build)
[![Tailwind](https://img.shields.io/badge/Tailwind-4.x-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Node](https://img.shields.io/badge/Node-22.23.4%2B-339933?logo=nodedotjs&logoColor=white)](https://nodejs.org)

[![Blast](public/blast.webp)](https://cjoyau.github.io/blast/)

## <img src="public/logo.svg" width="24" height="24" align="top" /> Key Features

- **Built with Astro 7, Tailwind CSS v4 &amp; Alpine.js**
- **10+ Pages**
- **20+ Sections**
- **Fully Responsive**
- **Fast &amp; Performant**
- **Multi-language** support
- **Dark &amp; Light Mode**
- **Clean &amp; Modern Design**
- Super Lightweight
- Client Router
- Content Collections
- **Blog** with Markdown and Prism syntax highlighting
- **Static site generation** (SSG) optimized
- **Content Security Policy** (CSP) enabled by default
- **Automatic sha256 hashing** of inline scripts and styles
- **Form Endpoint** agnostic
- **Turnstile** Spam Protection
- **Vitest** Unit Tests
- **Prettier** Code Formatter
- **Google Fonts**
- **Remix Icons**

## <img src="public/logo.svg" width="24" height="24" align="top" /> Getting Started

### Requirements

- Basic knowledge of Astro, HTML and CSS.
- Text editor (We recommend Visual Studio Code)
- Node.js 22 or higher.

### Environment variables

Before you start, make sure to create a `.env` file in the root of your project and add the following environment variables:

```dotenv
FORM_ENDPOINT=<your-form-endpoint> ①
TURNSTILE_SITEKEY=<your-sitekey> ②
GOOGLE_SITE_VERIFICATION=<your-verification-token> ③
```

1. Your Form Endpoint. We recommend [Basin](https://usebasin.com/?via=cjoyau) but you’re free to choose another.
2. Your Cloudflare Turnstile Site Key. You can find it in your Cloudflare dashboard.
3. Your Google Search Console verification token (optional). Added as a meta tag to the index page.

### Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                            |
| :------------------------ | :------------------------------------------------ |
| `npm install`             | Installs dependencies                             |
| `npm run dev`             | Starts local dev server at `localhost:4321`       |
| `npm run build`           | Check and build your production site to `./dist/` |
| `npm run preview`         | Preview your build locally, before deploying      |
| `npm run test`            | Run Vitest unit tests once                        |
| `npm run test:coverage`   | Run Vitest unit tests with v8 code coverage       |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check`  |
| `npm run astro -- --help` | Get help using the Astro CLI                      |
| `npm run format`          | Format source code with Prettier                  |
| `npm run release`         | Bump version, update changelog and tag release    |

## <img src="public/logo.svg" width="24" height="24" align="top" /> Agent Skills

### Site translation

You can ask an AI agent to translate the site into the language of your choice using the
repository’s [translation skill](.agents/skills/translate-site/SKILL.md).
Have a fluent speaker review the result.
RTL languages have not been tested.

For example:

```text
Translate this site into Spanish using the translate-site skill.
```

## <img src="public/logo.svg" width="24" height="24" align="top" /> Project Structure

Inside the project, you’ll see the following folders and files:

```
/ 📒
├── 📂 src/ ①
│   ├── 📂 assets/ ②
│   │   └── 📂 icons/ ③
│   ├── 📂 components/ ④
│   ├── 📂 content/ ⑤
│   ├── 📂 i18n/ ⑥
│   ├── 📂 layouts/ ⑦
│   ├── 📂 pages/ ⑧
│   ├── 📂 scripts/
│   │   └── 📄 entrypoint.ts ⑨
│   ├── 📂 styles/
│   │   └── 📄 global.css ⑩
│   ├── 📂 tests/ ⑪
│   └── 📄 content.config.ts ⑫
├── 📂 public/ ⑬
├── 📄 .prettierrc ⑭
├── 📄 astro.config.mjs ⑮
├── 📄 changelog.config.js ⑯
├── 📄 package-lock.json
├── 📄 package.json ⑰
├── 📄 README.md
├── 📄 tsconfig.json ⑱
└── 📄 vitest.config.ts ⑲
```

1. Project source code (components, pages, …)
2. Any processed assets (images, svgs, …)
3. Remix icons used as SVG components.
4. Reusable Astro components used to build pages.
5. Markdown content collections (multilingual blog, …)
6. Internationalization files that contain the translations of the textual content of the site.
7. Astro components that define the UI structure shared by one or more pages.
8. Astro components used to create new pages on your site. Each page is exposed as a route based on its file name.
9. Alpine.js entrypoint.
10. Tailwind configuration file. The theme section is where you define your color palette and fonts.
11. Tests (Vitest unit tests for components, …)
12. Content collections configuration file.
13. Any static assets (images, fonts, icons, …)
14. Prettier configuration file.
15. Astro configuration file.
16. Changelog configuration file.
17. File used by JavaScript package managers to manage your dependencies. It also defines the scripts that are commonly used to run Astro.
18. TypeScript configuration file.
19. Vitest configuration file.

## <img src="public/logo.svg" width="24" height="24" align="top" /> Deployment

Ready to build and deploy your site? Follow the [official documentation](https://docs.astro.build/en/guides/deploy/).

## <img src="public/logo.svg" width="24" height="24" align="top" /> License

This project is licensed under the terms of the MIT license.
