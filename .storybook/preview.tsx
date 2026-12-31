import addonVitest from '@storybook/addon-vitest';
import { definePreview } from '@storybook/react-vite';
import addonRtl from 'storybook-addon-rtl';

export default definePreview({
  addons: [addonVitest(), addonRtl()],
  initialGlobals: {
    addonRtl: 'rtl',
  },
});
