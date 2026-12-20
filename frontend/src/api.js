// A small memory that remembers data we already received.
const cache = {};

export function getCached(path) {
  return cache[path] || null;
}

export async function getData(path) {
  const response = await fetch('/api' + path);
  if (!response.ok) {
    throw new Error('Request failed with status ' + response.status);
  }
  const data = await response.json();
  cache[path] = data;
  return data;
}