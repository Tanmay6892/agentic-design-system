import tailwindcss from '@tailwindcss/vite';

export default {
  framework: '@storybook/react-vite',
  stories: ['../stories/**/*.mdx', '../stories/**/*.stories.jsx'],
  addons: ['@storybook/addon-a11y', '@storybook/addon-docs'],
  // A Figma code layer serves the preview from its own host and shows it in a frame.
  // Both are blocked by default, so relax them only there (see .figma/make/dev).
  core: { disableTelemetry: true, ...(process.env.FIGMA_PREVIEW ? { allowedHosts: true } : {}) },
  ...(process.env.FIGMA_PREVIEW ? { security: { insecureRemoteIframeEmbed: true } } : {}),
  // the component registry, served next to Storybook at /r/<name>.json
  staticDirs: [{ from: '../dist/r', to: '/r' }],
  viteFinal: (config) => ({ ...config, plugins: [...(config.plugins ?? []), tailwindcss()] }),
};
