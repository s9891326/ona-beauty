import { defineConfig } from 'astro/config';

// 之後換成自己的網域時：site 改成新網址，base 改成 '/'
export default defineConfig({
  site: 'https://s9891326.github.io',
  base: '/ona-beauty',
  devToolbar: { enabled: false },
});
