/**
 * What a "restore to this message" action needs: the text to put back into the
 * composer, and where that message sat in the user's own turn sequence. The
 * ordinal is nullable because a message that came from a tool or a system turn
 * has no position in the user's numbering.
 */
export type RestoreMessageTarget = {
  text: string
  userOrdinal: number | null
}
