let queue: Promise<unknown> = Promise.resolve();

const idle = () =>
  new Promise<void>((done) => {
    if ('requestIdleCallback' in window) requestIdleCallback(() => done(), { timeout: 400 });
    else setTimeout(done, 16);
  });

/** Runs start-up jobs one at a time in idle moments, so the main thread is never blocked for long. */
export function inTurn<T>(job: () => T | Promise<T>): Promise<T> {
  const next = queue.then(idle).then(job);
  queue = next.catch(() => {});
  return next;
}
