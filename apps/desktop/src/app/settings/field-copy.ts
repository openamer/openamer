export interface FieldCopyTree {
  [key: string]: string | FieldCopyTree
}

// Schema keys describe data paths in snake_case (`agent.model_name`); copy is
// authored in camelCase. Convert one dotted segment at a time.
function camelizeSegment(segment: string): string {
  return segment.replace(/_([a-z0-9])/g, (_, char: string) => char.toUpperCase())
}

function isCopyTree(value: unknown): value is FieldCopyTree {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

export function schemaKeyToFieldCopyKey(schemaKey: string): string {
  return schemaKey.split('.').map(camelizeSegment).join('.')
}

export function fieldCopyForSchemaKey(copy: Record<string, string>, schemaKey: string): string | undefined {
  // camelCase form first (that is how copy is authored), then the raw key for
  // hand-written maps that were never camelized.
  return copy[schemaKeyToFieldCopyKey(schemaKey)] ?? copy[schemaKey]
}

/**
 * Flatten a nested copy tree into a single dotted-key map.
 *
 * Keys may themselves be dotted, so nesting and dotted paths compose. An empty
 * segment, a duplicate resolved key, or a non-string leaf is an authoring bug
 * rather than something to paper over, so each throws with the offending path.
 */
export function defineFieldCopy(copy: FieldCopyTree): Record<string, string> {
  const flat: Record<string, string> = {}

  const walk = (node: FieldCopyTree, path: string[]) => {
    for (const [key, value] of Object.entries(node)) {
      const segments = key.split('.')

      if (segments.some(segment => segment.length === 0)) {
        throw new Error(`Invalid field copy key: ${[...path, key].join('.')}`)
      }

      const nextPath = [...path, ...segments]

      if (typeof value === 'string') {
        const leaf = nextPath.join('.')

        if (Object.prototype.hasOwnProperty.call(flat, leaf)) {
          throw new Error(`Duplicate field copy key: ${leaf}`)
        }

        flat[leaf] = value

        continue
      }

      if (!isCopyTree(value)) {
        throw new Error(`Invalid field copy value for key: ${nextPath.join('.')}`)
      }

      walk(value, nextPath)
    }
  }

  walk(copy, [])

  return flat
}
