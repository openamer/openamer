/** The one thing a failed embed says, kept here so every renderer fails alike. */
const FRAME = 'grid min-h-32 w-full place-items-center p-4'
const LABEL = 'text-xs font-medium text-(--ui-red)'

export function EmbedFail({ label }: { label: string }) {
  return (
    <span className={FRAME}>
      <span className={LABEL}>Failed to load {label} embed</span>
    </span>
  )
}
