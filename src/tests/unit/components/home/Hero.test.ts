import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { expect, test } from 'vitest';
import Hero from '@components/home/Hero.astro';
import { labels as en } from '@i18n/translations/en';

test('Hero renders correctly', async () => {
  const container = await AstroContainer.create();
  const result = await container.renderToString(Hero);

  expect(result).toContain(`<span class="sr-only select-none">${en.homeHero.title}</span>`);
  expect(result).toContain('<span aria-hidden="true">');
  expect(result).toContain(en.homeHero.description);
});
