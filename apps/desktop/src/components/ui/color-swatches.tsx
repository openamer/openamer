import { Codicon } from './codicon'

interface ColorSwatchesProps {
  swatches: readonly string[]
  value: null | string
  onChange: (color: null | string) => void
  clearLabel: string
  clearIcon?: string
  swatchLabel?: (color: string) => string
}

/**
 * A grid of colour dots with a "clear" row underneath.
 *
 * The selected dot is marked with a ring rather than a tick so the colour itself
 * stays fully visible. Both the profile rail and the project dialog render this,
 * which is why the picking behaviour lives here and not in either of them.
 */

interface SwatchProps {
  color: string
  selected: boolean
  onPick: (color: string) => void
  label?: string
}

function Swatch({ color, selected, onPick, label }: SwatchProps) {
  const ring = selected ? '0 0 0 2px var(--ui-bg-elevated), 0 0 0 3.5px currentColor' : undefined

  return (
    <button
      aria-label={label ?? color}
      aria-pressed={selected}
      className="size-5 rounded-full transition-transform hover:scale-110"
      onClick={() => onPick(color)}
      style={{ backgroundColor: color, boxShadow: ring, color }}
      type="button"
    />
  )
}

export function ColorSwatches({
  swatches,
  value,
  onChange,
  clearLabel,
  clearIcon = 'circle-slash',
  swatchLabel
}: ColorSwatchesProps) {
  return (
    <div>
      <div className="grid grid-cols-6 gap-1.5">
        {swatches.map(color => (
          <Swatch
            color={color}
            key={color}
            label={swatchLabel?.(color)}
            onPick={onChange}
            selected={color === value}
          />
        ))}
      </div>
      <button
        className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-md py-1 text-xs text-(--ui-text-tertiary) transition hover:bg-(--ui-control-hover-background) hover:text-foreground"
        onClick={() => onChange(null)}
        type="button"
      >
        <Codicon name={clearIcon} size="0.75rem" />
        {clearLabel}
      </button>
    </div>
  )
}
