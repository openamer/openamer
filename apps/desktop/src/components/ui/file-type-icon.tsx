import { ToolIcon, type ToolIconProps } from '@/components/ui/tool-icon'
import { codiconForFilename, codiconForLanguage } from '@/lib/markdown-code'

export interface FileTypeIconProps extends Omit<ToolIconProps, 'name'> {
  /** Code-fence language tag such as `ts` or `json`; ignored when `path` is set. */
  language?: string
  /** File path or bare name. Its extension wins over `language`. */
  path?: string
}

/**
 * The icon for a file or a code language.
 *
 * Both lookups go through the same mapping the code blocks use, so a `.ts` row
 * and a ```ts fence show the same glyph. `path` takes precedence: a file row
 * knows its extension, a fenced block only knows its language tag.
 */
export function FileTypeIcon({ language, path, ...props }: FileTypeIconProps) {
  const glyph = path ? codiconForFilename(path) : codiconForLanguage(language)

  return <ToolIcon name={glyph} {...props} />
}
