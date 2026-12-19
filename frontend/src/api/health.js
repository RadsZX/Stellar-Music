import { apiGet } from './client.js'

export async function getHealth(signal) {
  const health = await apiGet('/api/health', { signal })

  if (health.status !== 'healthy') {
    throw new Error('The API is reachable, but it is reporting an unhealthy status.')
  }

  return health
}
