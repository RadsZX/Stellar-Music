import { useCallback, useEffect, useRef, useState } from 'react'
import { getHealth } from '../api/health.js'

export function useHealthCheck() {
  const [health, setHealth] = useState({
    status: 'loading',
    data: null,
    error: '',
  })
  const controllerRef = useRef(null)

  const retry = useCallback(async () => {
    controllerRef.current?.abort()
    const controller = new AbortController()
    controllerRef.current = controller
    setHealth({ status: 'loading', data: null, error: '' })

    try {
      const data = await getHealth(controller.signal)
      setHealth({ status: 'success', data, error: '' })
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') {
        return
      }

      setHealth({
        status: 'error',
        data: null,
        error: error instanceof Error ? error.message : 'Something went wrong.',
      })
    }
  }, [])

  useEffect(() => {
    void retry()

    return () => controllerRef.current?.abort()
  }, [retry])

  return { ...health, retry }
}
