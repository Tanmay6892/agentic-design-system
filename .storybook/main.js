import tailwindcss from '@tailwindcss/vite';

export default {
  framework: '@storybook/react-vite',
  stories: ['../stories/**/*.mdx', '../stories/**/*.stories.jsx'],
  addons: ['@storybook/addon-a11y', '@storybook/addon-docs'],
  core: { disableTelemetry: true },
  // the component registry, served next to Storybook at /r/<name>.json
  staticDirs: [{ from: '../dist/r', to: '/r' }],
  viteFinal: (config) => ({ ...config, plugins: [...(config.plugins ?? []), tailwindcss()] }),
};
