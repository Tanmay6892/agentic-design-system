// Class merging that knows this system's custom utilities, so a later class replaces an earlier one.
// Components import cn from here, never from 'cn' directly. Add new custom utilities to this list.
import { createCn } from 'cn/config';

export const cn = createCn<'type'>({
  extend: {
    theme: {
      spacing: ['control-x', 'control-y', 'inline-gap', 'stack-gap', 'surface-padding', 'section-gap'],
      radius: ['control', 'surface', 'overlay', 'sharp'],
    },
    classGroups: {
      type: [{ type: ['page-title', 'surface-title', 'body', 'body-dense', 'label', 'caption', 'code'] }],
      h: [{ h: ['control-sm', 'control-md', 'control-lg'] }],
      size: [{ size: ['icon'] }],
      z: [{ z: ['sticky', 'overlay', 'modal', 'toast'] }],
      opacity: [{ opacity: ['disabled'] }],
      duration: [{ duration: ['fast', 'base', 'slow'] }],
      transition: [{ transition: ['feedback', 'enter', 'exit', 'reveal'] }],
    },
    // A type style sets all of these, so it replaces earlier ones. A later single class still overrides it.
    conflictingClassGroups: { type: ['font-size', 'font-weight', 'font-family', 'leading', 'tracking'] },
  },
});
