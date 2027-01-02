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
    (Story, { globals, viewMode }) => {
      useEffect(() => {
        const root = document.documentElement;
        root.classList.toggle('dark', globals.theme === 'dark');
        if (globals.shape === 'sharp') root.dataset.shape = 'sharp';
        else delete root.dataset.shape;
      }, [globals.theme, globals.shape]);
      // A docs page holds many stories, so only the canvas gets a main landmark.
      const Root = viewMode === 'docs' ? 'div' : 'main';
      return (
        <Root className="bg-background text-foreground p-surface-padding flex flex-col gap-section-gap" style={{ minHeight: viewMode === 'docs' ? undefined : '100vh' }}>
          <Story />
        </Root>
      );
    },
  ],
};
