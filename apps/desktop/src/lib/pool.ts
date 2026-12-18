/**
 * `Promise.all(items.map(fn))` with a concurrency cap, results in input order.
 *
 * The cap exists so a many-repo probe does not spawn one `git` process per
 * repository at once. It is also clamped to the item count, so an empty list
 * starts no workers instead of one idle one.
 */
export async function mapPool<T, R>(
  items: readonly T[],
  limit: number,
  fn: (item: T) => Promise<R>
): Promise<R[]> {
  const results = new Array<R>(items.length)
  const workerCount = Math.min(Math.max(1, limit), items.length)
  let cursor = 0

  const runWorker = async () => {
    while (cursor < items.length) {
      const index = cursor
      cursor += 1
      results[index] = await fn(items[index])
    }
  }

  await Promise.all(Array.from({ length: workerCount }, runWorker))

  return results
}
