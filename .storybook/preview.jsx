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
    options: { storySort: { order: ['Foundations', 'Components', 'Patterns'] } },
  },
  decorators: [
    (Story, { globals }) => {
      useEffect(() => {
        const root = document.documentElement;
        root.classList.toggle('dark', globals.theme === 'dark');
        if (globals.shape === 'sharp') root.dataset.shape = 'sharp';
        else delete root.dataset.shape;
      }, [globals.theme, globals.shape]);
      return (
        <main className="bg-background text-foreground p-surface-padding flex flex-col gap-section-gap" style={{ minHeight: '100vh' }}>
          <Story />
        </main>
      );
    },
  ],
};
