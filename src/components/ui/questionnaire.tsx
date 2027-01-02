'use client';

// Adapted from shadcn/ui Questionnaire (MIT). The questions an agent asks before it acts.
import * as React from 'react';
import { Check } from 'lucide-react';
import { Questionnaire as Primitive } from '@shadcn/react/questionnaire';
import type { VariantProps } from 'class-variance-authority';
import { cn } from '../../lib/cn';
import { buttonVariants } from './button-variants';

type Look = VariantProps<typeof buttonVariants>;

function Questionnaire({ className, ...props }: React.ComponentProps<typeof Primitive.Root>) {
  return <Primitive.Root data-slot="questionnaire" className={cn('flex w-full min-w-0 flex-col gap-(--questionnaire-gap)', className)} {...props} />;
}

function QuestionnaireProgress({ className, ...props }: React.ComponentProps<typeof Primitive.Progress>) {
  return <Primitive.Progress data-slot="questionnaire-progress" className={cn('w-fit type-caption text-muted-foreground tabular-nums', className)} {...props} />;
}

function QuestionnaireItem({ className, ...props }: React.ComponentProps<typeof Primitive.Item>) {
  return <Primitive.Item data-slot="questionnaire-item" className={cn('m-0 flex min-w-0 flex-col gap-(--questionnaire-gap) border-0 p-0', className)} {...props} />;
}

function QuestionnaireTitle({ className, ...props }: React.ComponentProps<typeof Primitive.Title>) {
  return <Primitive.Title data-slot="questionnaire-title" className={cn('float-left w-full p-0 type-surface-title text-pretty', className)} {...props} />;
}

function QuestionnaireDescription({ className, ...props }: React.ComponentProps<typeof Primitive.Description>) {
  return <Primitive.Description data-slot="questionnaire-description" className={cn('m-0 type-body-dense text-pretty text-muted-foreground', className)} {...props} />;
}

function QuestionnaireChoices({ className, ...props }: React.ComponentProps<typeof Primitive.Choices>) {
  return <Primitive.Choices data-slot="questionnaire-choices" className={cn('grid min-w-0 gap-inline-gap', className)} {...props} />;
}

function QuestionnaireChoice({ children, className, ...props }: React.ComponentProps<typeof Primitive.Choice>) {
  return (
    <Primitive.Choice
      data-slot="questionnaire-choice"
      className={cn(
        'group/questionnaire-choice relative flex min-h-(--size-control-lg) cursor-pointer items-start gap-inline-gap p-(--questionnaire-choice-padding) text-left type-body-dense select-none',
        'rounded-(--questionnaire-choice-radius) border-(length:--border-width-default) border-input bg-background transition-feedback hover:bg-muted',
        'data-checked:border-primary data-checked:bg-muted data-invalid:border-destructive',
        'has-[>input:focus-visible]:outline-(length:--border-width-focus) has-[>input:focus-visible]:outline-offset-(--border-width-focus-offset) has-[>input:focus-visible]:outline-ring has-[>input:focus-visible]:outline-solid',
        'data-disabled:cursor-not-allowed data-disabled:opacity-disabled',
        className,
      )}
      {...props}
    >
      <Primitive.ChoiceInput data-slot="questionnaire-choice-input" className="absolute inset-0 z-sticky m-0 size-full cursor-[inherit] opacity-0" />
      <span
        aria-hidden="true"
        data-slot="questionnaire-choice-indicator"
        className={cn(
          'pointer-events-none mt-0.5 flex size-(--questionnaire-indicator-size) shrink-0 items-center justify-center border-(length:--border-width-default) border-input bg-background',
          'rounded-(--checkbox-radius) group-data-[type=radio]/questionnaire-choice:rounded-full',
          'group-data-checked/questionnaire-choice:border-primary group-data-checked/questionnaire-choice:bg-primary group-data-checked/questionnaire-choice:text-primary-foreground',
        )}
      >
        <span className="hidden size-(--questionnaire-dot-size) rounded-full bg-primary-foreground forced-colors:bg-[CanvasText] group-data-[type=radio]/questionnaire-choice:group-data-checked/questionnaire-choice:block" />
        <Check className="hidden size-full group-data-[type=checkbox]/questionnaire-choice:group-data-checked/questionnaire-choice:block" />
      </span>
      <Primitive.ChoiceLabel data-slot="questionnaire-choice-label" className="flex min-w-0 flex-1 flex-col wrap-break-word">
        {children}
      </Primitive.ChoiceLabel>
      <Primitive.ChoiceShortcut
        data-slot="questionnaire-choice-shortcut"
        className="pointer-events-none ml-auto hidden min-w-(--size-target-min) shrink-0 items-center justify-center rounded-(--radius-control) border-(length:--border-width-default) border-border bg-background type-caption text-muted-foreground group-data-[shortcut]/questionnaire-choice:inline-flex"
      />
    </Primitive.Choice>
  );
}

function QuestionnaireChoiceDescription({ className, ...props }: React.ComponentProps<'span'>) {
  return <span data-slot="questionnaire-choice-description" className={cn('type-caption text-muted-foreground', className)} {...props} />;
}

function QuestionnaireInput({ className, ...props }: React.ComponentProps<typeof Primitive.Input>) {
  return (
    <div data-slot="questionnaire-input-wrapper" className="min-w-0">
      <Primitive.Input
        data-slot="questionnaire-input"
        className={cn(
          'min-h-(--questionnaire-input-height) w-full min-w-0 rounded-(--input-radius) border-(length:--border-width-default) border-input bg-background px-(--input-padding-x) type-body-dense transition-feedback',
          'placeholder:text-muted-foreground aria-invalid:border-destructive disabled:cursor-not-allowed disabled:opacity-disabled',
          className,
        )}
        {...props}
      />
    </div>
  );
}

function QuestionnaireError({ className, ...props }: React.ComponentProps<typeof Primitive.Error>) {
  return <Primitive.Error data-slot="questionnaire-error" className={cn('m-0 type-body-dense text-destructive', className)} {...props} />;
}

function QuestionnaireActions({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="questionnaire-actions" className={cn('flex w-full flex-wrap items-center justify-end gap-inline-gap *:data-[slot=questionnaire-previous]:mr-auto', className)} {...props} />;
}

function QuestionnairePrevious({ children, className, size = 'default', variant = 'outline', ...props }: React.ComponentProps<typeof Primitive.Previous> & Look) {
  return (
    <Primitive.Previous data-slot="questionnaire-previous" className={cn(buttonVariants({ size, variant }), className as string)} {...props}>
      {children ?? 'Previous'}
    </Primitive.Previous>
  );
}

function QuestionnaireSkip({ children, className, size = 'default', variant = 'ghost', ...props }: React.ComponentProps<typeof Primitive.Skip> & Look) {
  return (
    <Primitive.Skip data-slot="questionnaire-skip" className={cn(buttonVariants({ size, variant }), className as string)} {...props}>
      {children ?? 'Skip'}
    </Primitive.Skip>
  );
}

function QuestionnaireNext({ children, className, size = 'default', variant = 'default', ...props }: React.ComponentProps<typeof Primitive.Next> & Look) {
  return (
    <Primitive.Next data-slot="questionnaire-next" className={cn(buttonVariants({ size, variant }), className as string)} {...props}>
      {children ?? 'Next'}
    </Primitive.Next>
  );
}

function QuestionnaireSubmit({ children, className, size = 'default', variant = 'default', ...props }: React.ComponentProps<typeof Primitive.Submit> & Look) {
  return (
    <Primitive.Submit data-slot="questionnaire-submit" className={cn(buttonVariants({ size, variant }), className as string)} {...props}>
      {children ?? 'Submit'}
    </Primitive.Submit>
  );
}

export {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoiceDescription,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
};
