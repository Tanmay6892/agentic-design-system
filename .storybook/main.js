import tailwindcss from '@tailwindcss/vite';

export default {
  framework: '@storybook/react-vite',
  stories: ['../stories/**/*.stories.jsx'],
  addons: ['@storybook/addon-a11y'],
  core: { disableTelemetry: true },
  viteFinal: (config) => ({ ...config, plugins: [...(config.plugins ?? []), tailwindcss()] }),
};
