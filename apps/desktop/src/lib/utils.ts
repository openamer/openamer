import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * Compose class names.
 *
 * `clsx` flattens the conditional shapes (strings, arrays, objects) and
 * `tailwind-merge` then drops the loser of any conflict, so a caller's `px-4`
 * beats a variant's `px-2` instead of both landing in the attribute and leaving
 * the winner to stylesheet order.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}
