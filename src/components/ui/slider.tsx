'use client';

// Adapted from shadcn/ui Slider (MIT). A value picked by feel. Use an Input when the exact number matters.
import * as React from 'react';
import { Slider as Primitive } from 'radix-ui';
import { cn } from '../../lib/cn';

type SliderProps = React.ComponentProps<typeof Primitive.Root> & {
  /** Names each handle for assistive tech. One per value. */
  thumbLabels?: string[];
  /** Says the value with its unit, for example "80 percent". */
  valueText?: (value: number) => string;
};

function Slider({ className, defaultValue, value, min = 0, max = 100, thumbLabels = [], valueText, onValueChange, ...props }: SliderProps) {
  const [own, setOwn] = React.useState(defaultValue ?? [min]);
  const values = value ?? own;
  return (
    <Primitive.Root
      data-slot="slider"
      value={values}
      min={min}
      max={max}
      onValueChange={(next) => {
        setOwn(next);
        onValueChange?.(next);
      }}
      className={cn(
        'relative flex min-h-(--slider-hit-size) w-full touch-none items-center select-none data-disabled:opacity-disabled',
        'data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-(--slider-min-length) data-[orientation=vertical]:w-(--slider-hit-size) data-[orientation=vertical]:flex-col data-[orientation=vertical]:justify-center',
        className,
      )}
      {...props}
    >
      <Primitive.Track
        data-slot="slider-track"
        // the edge keeps the empty part of the track at 3:1
        className="relative grow overflow-hidden rounded-full border-(length:--border-width-default) border-input bg-muted data-[orientation=horizontal]:h-(--slider-track-size) data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-(--slider-track-size)"
      >
        <Primitive.Range data-slot="slider-range" className="absolute bg-primary data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full forced-colors:bg-[Highlight]" />
      </Primitive.Track>
      {values.map((current, index) => (
        <Primitive.Thumb
          key={index}
          data-slot="slider-thumb"
          aria-label={thumbLabels[index] ?? props['aria-label'] ?? `Value ${index + 1}`}
          aria-valuetext={valueText?.(current)}
          className="relative block size-(--slider-thumb-size) shrink-0 rounded-full border-(length:--border-width-focus) border-primary bg-background after:absolute after:top-1/2 after:left-1/2 after:size-(--slider-hit-size) after:-translate-x-1/2 after:-translate-y-1/2 forced-colors:border-[CanvasText]"
        />
      ))}
    </Primitive.Root>
  );
}

export { Slider };
