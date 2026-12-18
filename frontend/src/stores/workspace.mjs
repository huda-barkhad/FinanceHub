export function createStore() {
  let state = { groups: [], rows: [] };
  const listeners = new Set();
  function snapshot() {
    return structuredClone(state);
  }
  function replace(data) {
    if (!Array.isArray(data?.rows) || !Array.isArray(data.groups))
      throw new TypeError("Expected a workspace snapshot");
    state = structuredClone(data);
    for (const notify of listeners) notify(snapshot());
    return snapshot();
  }
  function subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  }
  return { snapshot, replace, subscribe };
}
