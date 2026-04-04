// eslint-disable-next-line no-unused-vars
let todayStr = new Date().toISOString().replace(/T.*$/, ""); // YYYY-MM-DD of today

export const INITIAL_EVENTS = [];

export function createEventId() {
  return crypto.randomUUID();
}
