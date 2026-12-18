/**
 * What a fenced-block renderer receives. Declared in its own module so the
 * renderers and the registry can both reference it without importing each other.
 */
export type RichFenceProps = {
  code: string
  /**
   * True while the surrounding message is still streaming. Renderers that can
   * throw on partial input (mermaid) wait for false before parsing.
   */
  streaming?: boolean
}
