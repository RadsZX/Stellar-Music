const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, '')

export async function apiGet(path, { signal } = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      Accept: 'application/json',
    },
    signal,
  })

  if (!response.ok) {
    throw new Error(`The server responded with ${response.status} ${response.statusText}.`)
  }

  try {
    return await response.json()
  } catch (error) {
    if (error.name === 'AbortError') {
      throw error
    }

    throw new Error('The server returned an invalid response.')
  }
}
