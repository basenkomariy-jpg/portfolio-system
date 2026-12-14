import { definePreview } from '@storybook/nextjs-vite';
import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';
import '../src/app/globals.css';
import { birthstone, inter, italiana, roboto } from '../src/app/fonts';

const fontVariables = `${italiana.variable} ${birthstone.variable} ${inter.variable} ${roboto.variable}`;

// На сайті змінні шрифтів стоять на <html>; у Storybook ставимо їх туди ж,
// щоб шрифти працювали і в історіях, і на сторінках docs.
if (typeof document !== 'undefined') {
  document.documentElement.classList.add(...fontVariables.split(' '));
}

export default definePreview({
  addons: [addonA11y(), addonDocs()],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
});
