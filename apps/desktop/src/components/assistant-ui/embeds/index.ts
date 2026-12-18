// Barrel for the embed renderers. Values and types are exported in separate
// blocks so a type-only consumer never pulls the renderer code in.
export { extractAlert, MarkdownAlert } from './alert'
export { detectEmbed, isEmbeddableUrl } from './providers'
export { RICH_FENCE_LANGUAGES, RichCodeBlock } from './registry'
export { UrlEmbed } from './url-embed'

export type { EmbedDescriptor } from './providers'
