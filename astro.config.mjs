import { defineConfig } from 'astro/config';

// 之後換成自己的網域時，改 site 就好
export default defineConfig({
  site: 'https://ona-beauty.pages.dev',
  devToolbar: { enabled: false },
});
