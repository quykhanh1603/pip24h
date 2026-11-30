import { defineConfig } from 'astro/config';
import { SITE_URL } from './src/config/site';

// Language routing is our own: every page lives under /<lang>/ (see src/pages/[lang]).
// We do not use Astro's built-in i18n fallback, because a missing translation must
// stay missing instead of becoming a thin copy of the English page.
export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  build: { format: 'directory' },
});
