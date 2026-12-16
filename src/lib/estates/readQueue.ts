// A one-at-a-time queue for the hub's listing reads (ListingCounts). The feed
// refuses a client that hammers it, so reads run one after another, and a read
// whose subscriber has gone (the hub unmounted, or its row's effect cleaned up)
// is skipped when its turn comes rather than sent. Self-contained for the tests.

export function createReadQueue<S, T>(read: (scope: S) => Promise<T>) {
  let tail: Promise<unknown> = Promise.resolve()
  /** Resolves with the read's answer, or undefined when `isLive()` was false at its turn. */
  return function enqueue(scope: S, isLive: () => boolean): Promise<T | undefined> {
    const next = tail.then(() => (isLive() ? read(scope) : undefined))
    tail = next.catch(() => undefined)
    return next
  }
}
