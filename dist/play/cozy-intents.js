/**
 * A single writer for real-time frames, player commands and recovery.
 * Keys identify one intent while it is waiting for storage or rendering.
 * Queued operations re-enter the domain against the latest committed state.
 */
export class FarmIntents {
  /** @type {Set<string>} */
  #pending = new Set();
  #tail = Promise.resolve();

  get size() { return this.#pending.size; }

  /** @template T
   * @param {string} key
   * @param {()=>T|Promise<T>} operation
   * @returns {Promise<T>|null} Null means that no operation was accepted.
   */
  submit(key, operation) {
    if (this.#pending.has(key) || this.size >= 12) return null;
    this.#pending.add(key);
    const run = this.#tail.then(operation).finally(() => this.#pending.delete(key));
    // Report exceptions to the caller, but keep following intents runnable.
    this.#tail = run.then(() => {}, () => {});
    return run;
  }
}
