import { defineConfig } from 'vite';

// Цей файл читає лише Storybook, сайт збирає Next.js.
// Storybook збирається в public/storybook, тому копіювати public у результат не можна:
// тека копіювалася б сама в себе і збірка падала б.
export default defineConfig({
  publicDir: false,
});
