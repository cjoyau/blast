## [1.0.2](https://github.com/cjoyau/blast/compare/v1.0.1...v1.0.2) (2026-12-21)

### 🐛 Bug Fixes

* Add noindex meta for 404 page ([#74](https://github.com/cjoyau/blast/issues/74)) ([467e26e](https://github.com/cjoyau/blast/commit/467e26e3878edb82861bcc9ded1952ef2d74ce71))
* Exclude astro-managed fonts from computed hashes ([#67](https://github.com/cjoyau/blast/issues/67)) ([995862b](https://github.com/cjoyau/blast/commit/995862b28b6e8205414d07308bcd493e977a559d))
* Handle unavailable local storage ([#75](https://github.com/cjoyau/blast/issues/75)) ([0b78358](https://github.com/cjoyau/blast/commit/0b78358a0682c3120ff665ce6ce754f5b6e9fb6c))
* Improve contact form error retry UX ([#69](https://github.com/cjoyau/blast/issues/69)) ([386132a](https://github.com/cjoyau/blast/commit/386132ad120051b812e851869f68d60207b16a37))
* Improve hero heading a11y for screen readers ([#70](https://github.com/cjoyau/blast/issues/70)) ([2190227](https://github.com/cjoyau/blast/commit/2190227fdf88b8077bdbf5ad3b6ee47fe83a9974))
* Improve menu dismissal ([#72](https://github.com/cjoyau/blast/issues/72)) ([4ed118c](https://github.com/cjoyau/blast/commit/4ed118c55f0473710acbd2837b2786776f2db656))
* Respect reduced motion ([#71](https://github.com/cjoyau/blast/issues/71)) ([5352801](https://github.com/cjoyau/blast/commit/5352801158206ea0077c12b1b6ef61d15a6ecba6))

### 🔒️ Security

* Set up security policy ([#66](https://github.com/cjoyau/blast/issues/66)) ([fb7ad18](https://github.com/cjoyau/blast/commit/fb7ad187d8e77bb3ec0d502aeef26550d3d82e44))

### 📝 Documentation

* Document the format command ([#77](https://github.com/cjoyau/blast/issues/77)) ([f20aa09](https://github.com/cjoyau/blast/commit/f20aa09ad8b74c1c45ddf457183fee95525c12e0))

### 🔨 Builds

* Script to format code with prettier ([#73](https://github.com/cjoyau/blast/issues/73)) ([7f04b18](https://github.com/cjoyau/blast/commit/7f04b18fc3b2160618f63c622fc88827616de11a))

## [1.0.1](https://github.com/cjoyau/blast/compare/v1.0.0...v1.0.1) (2026-12-07)

### 🐛 Bug Fixes

* 404 heading contains invalid block elements ([#59](https://github.com/cjoyau/blast/issues/59)) ([7874eeb](https://github.com/cjoyau/blast/commit/7874eeb6b967c11471cea1648ba016d2d00f7427))
* Theme observer callbacks may outlive DNA background ([#60](https://github.com/cjoyau/blast/issues/60)) ([108d530](https://github.com/cjoyau/blast/commit/108d53038b803d9d96fda8bc0c7798348fced1e7))

### 🎨 Styles

* .prettierignore CHANGELOG.md ([#55](https://github.com/cjoyau/blast/issues/55)) ([6398900](https://github.com/cjoyau/blast/commit/6398900c5e263b4697393a7dc2efe150c8b11d55))
* Code highlighting with Prism coldark theme ([#57](https://github.com/cjoyau/blast/issues/57)) ([63b15a9](https://github.com/cjoyau/blast/commit/63b15a9553e5861b160dac9801cde68549ca3ebe))
* Remove redundant styles from coldark theme ([#58](https://github.com/cjoyau/blast/issues/58)) ([e705cc7](https://github.com/cjoyau/blast/commit/e705cc74dcc02ea61da9d9cb8cec4e1588fceb10))

### 👷 Continuous Integrations

* Use repository vars for deployment ([#61](https://github.com/cjoyau/blast/issues/61)) ([eb4756b](https://github.com/cjoyau/blast/commit/eb4756b92f8fbd436f6d8f131b66507c1e919c2e))

### 🔧 Chores

* Match styleDirective hash with astro updates ([#63](https://github.com/cjoyau/blast/issues/63)) ([8d48a87](https://github.com/cjoyau/blast/commit/8d48a870f0ebabad020d9b1d7a8579e6bf125baf))
* Optional Google site verification meta ([#56](https://github.com/cjoyau/blast/issues/56)) ([92fbbe2](https://github.com/cjoyau/blast/commit/92fbbe2568b61baf3f293180c501ab52fc74db78))
* Streamline release process ([#54](https://github.com/cjoyau/blast/issues/54)) ([6f1fac4](https://github.com/cjoyau/blast/commit/6f1fac4ff516cf08dd0a1b8a325e518112587b8d))

## 1.0.0 (2026-11-30)

### ✨ Features

* Blast · Blue astro theme ([b55e40c](https://github.com/cjoyau/blast/commit/b55e40cf20b1dc0f51a2fb758e7297c7f22be650))
* Blog with MarkDown and Prism syntax highlighting ([#48](https://github.com/cjoyau/blast/issues/48)) ([386264c](https://github.com/cjoyau/blast/commit/386264c641f2105f7b4696a93b80c9c14165bf53))
* Choose your own Form Endpoint ([#39](https://github.com/cjoyau/blast/issues/39)) ([3ab5a85](https://github.com/cjoyau/blast/commit/3ab5a8554ae8d2f714d6e18be015dfdda006287d))

### 🐛 Bug Fixes

* Adjust buttons contrast to improve a11y ([#35](https://github.com/cjoyau/blast/issues/35)) ([53f2fdf](https://github.com/cjoyau/blast/commit/53f2fdf5f2c336cb86ef9c004cb5c45941023d09))
* Make base path optional ([d0558eb](https://github.com/cjoyau/blast/commit/d0558eb584283d07cd01b5d12cf1b62fca3e5200))
* Redirect index to preferred language ([#4](https://github.com/cjoyau/blast/issues/4)) ([f165b44](https://github.com/cjoyau/blast/commit/f165b44d7e1e598ebc9e807d9fd570019bdb755b))
* TypeScript path alias not resolving in Astro config ([7caa3d4](https://github.com/cjoyau/blast/commit/7caa3d45b37af787efc498a8bb48a35fc616b1c2))

### 🔒️ Security

* Remove data URI from CSP directives ([a959e90](https://github.com/cjoyau/blast/commit/a959e90894e436c400cdec08bf8af730fe27df61))

### ♻️ Code Refactoring

* CSS utility for bright text ([#46](https://github.com/cjoyau/blast/issues/46)) ([1440711](https://github.com/cjoyau/blast/commit/14407117de13be02ad4321d79c8632cd959d0ee1))
* Simplify index redirect logic ([7723d5f](https://github.com/cjoyau/blast/commit/7723d5fae1eb167d34294620d665dc4e144dc414))

### 📝 Documentation

* Add project badges to README ([d058ff3](https://github.com/cjoyau/blast/commit/d058ff3d8d8e988da03e1f5c0b6f585857a02141))
* Add theme image to Readme ([#38](https://github.com/cjoyau/blast/issues/38)) ([0c93548](https://github.com/cjoyau/blast/commit/0c935489a2c4f709e4188aa657f78354b24fc8e9))
* Align logo with titles ([7ee4265](https://github.com/cjoyau/blast/commit/7ee426519f1f253b1e7f6e684fec7ce608812a15))
* Detailed commands in the README ([c2f1936](https://github.com/cjoyau/blast/commit/c2f193653eed7769f1061a14125da63c0040e0f0))
* Update README headings ([27814da](https://github.com/cjoyau/blast/commit/27814daa2278998f84bdba24e1f38cc995e20f69))

### 🎨 Styles

* Add logo to README heading ([44c00cb](https://github.com/cjoyau/blast/commit/44c00cb2e13755ba34e9ad397b9f55719dfe5c99))
* Avoid Companies tiles clipping when hovered ([#36](https://github.com/cjoyau/blast/issues/36)) ([f755350](https://github.com/cjoyau/blast/commit/f755350202224abd9ffec8b09a356509b2d46812))
* Place PricingTable items center ([267cb4f](https://github.com/cjoyau/blast/commit/267cb4f8fe8c050ee74cc5861700c467cf1da1a2))
* Update prettier config ([#33](https://github.com/cjoyau/blast/issues/33)) ([52766c9](https://github.com/cjoyau/blast/commit/52766c96b52786bdf2acf289c93b10363bcca9b5))

### ✅ Tests

* Use dedicated matcher for null assertions ([c528d49](https://github.com/cjoyau/blast/commit/c528d49dc5e9e8db17abaefe000d30b1847503ae))

### 👷 Continuous Integrations

* Move permission from workflow level to job level ([0848137](https://github.com/cjoyau/blast/commit/0848137bfdaef8073a886b99dd7ffe67bbd1e409))
* Use full commit SHA for withastro/action ([58c21d9](https://github.com/cjoyau/blast/commit/58c21d9bcbcccf08e0f98bdbe53f1c1d79989d8b))

### 🔧 Chores

* **agents:** Add instructions for AI Agents ([cbdef8d](https://github.com/cjoyau/blast/commit/cbdef8dd663258a0bb69afb401e8a8af4ba5d178))
* Changelog configuration ([#49](https://github.com/cjoyau/blast/issues/49)) ([e7520cf](https://github.com/cjoyau/blast/commit/e7520cfa2c7466bad42c14f47ad6115d38e59a19))
* Changelog ignores release commits ([#51](https://github.com/cjoyau/blast/issues/51)) ([edd81eb](https://github.com/cjoyau/blast/commit/edd81eb8ab8610eb4145f4f72e922017010ef309))
* Make quotes usage consistent ([#47](https://github.com/cjoyau/blast/issues/47)) ([7946f54](https://github.com/cjoyau/blast/commit/7946f5491de658810d50b6b714fa820849d2eb37))
* Match styleDirective hash with astro updates ([#43](https://github.com/cjoyau/blast/issues/43)) ([e020495](https://github.com/cjoyau/blast/commit/e02049501cb388c2d1c55dd0c38a9cd4e105c1e8))
* Set up Dependabot ([f144f20](https://github.com/cjoyau/blast/commit/f144f207312f4f8bad3728712b15ece863883027))
