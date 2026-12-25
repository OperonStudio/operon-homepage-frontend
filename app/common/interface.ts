/**
 * The failure shape thrown by `@operonstudio/request`: a normal Error whose
 * `body` is the decoded JSON response, when the server sent one.
 */
export interface ApiError extends Error {
  status?: number;
  body?: { message?: string };
}
