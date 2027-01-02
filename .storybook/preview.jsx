import { useEffect } from 'react';
import './preview.css';

const toggle = (description, items) => ({
  description,
  toolbar: { title: description, items, dynamicTitle: true },
});

export default {
  globalTypes: {
    theme: toggle('Theme', ['light', 'dark']),
    shape: toggle('Shape', ['round', 'sharp']),
  },
  initialGlobals: { theme: 'light', shape: 'round' },
  parameters: {
    layout: 'fullscreen',
    options: { storySort: { order: ['Guidelines', 'Foundations', 'Components', 'Patterns'] } },
  },
  decorators: [
    (Story, { globals, viewMode, parameters }) => {
      useEffect(() => {
        const root = document.documentElement;
        root.classList.toggle('dark', globals.theme === 'dark');
        if (globals.shape === 'sharp') root.dataset.shape = 'sharp';
        else delete root.dataset.shape;
      }, [globals.theme, globals.shape]);
      // A docs page holds many stories, so only the canvas gets a main landmark.
      // An app shell story brings its own main.
      const Root = viewMode === 'docs' || parameters.ownMain ? 'div' : 'main';
      return (
        <Root className={`bg-background text-foreground flex flex-col gap-section-gap ${parameters.ownMain ? '' : 'p-surface-padding'}`} style={{ minHeight: viewMode === 'docs' ? undefined : '100vh' }}>
          <Story />
        </Root>
      );
    },
  ],
};
