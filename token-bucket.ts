/** Token-bucket rate limiter. No Redis, no deps; clock is injected for testability. */
export class TokenBucket {
  private ratePerSec: number;
  private capacity: number;
  private now: () => number;
  private tokens: number;
  private last: number;
  constructor(ratePerSec: number, capacity: number, now: () => number) {
    this.ratePerSec = ratePerSec;
    this.capacity = capacity;
    this.now = now;
    this.tokens = capacity;
    this.last = now();
  }
  allow(cost = 1): boolean {
    const t = this.now();
    this.tokens = Math.min(this.capacity, this.tokens + (t - this.last) * this.ratePerSec);
    this.last = t;
    if (this.tokens >= cost) { this.tokens -= cost; return true; }
    return false;
  }
}
