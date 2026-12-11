// server/src/lib/httpError.ts
/** An error whose message is safe to show to API clients. */
export class HttpError extends Error {
  constructor(
    public readonly status: number,
    message: string,
    /** Optional machine-readable reason, sent to clients as `code`. */
    public readonly code?: string,
  ) {
    super(message);
    this.name = 'HttpError';
  }
}
