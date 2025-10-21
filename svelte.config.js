import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/kit/vite';

const config = {
  kit: {
    adapter: adapter(),
    alias: {
      $lib: 'src/lib'
    },
    prerender: {
      entries: ['*']
    }
  },
  preprocess: vitePreprocess()
};

export default config;
