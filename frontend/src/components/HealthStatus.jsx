import { AlertCircle, Check, LoaderCircle, RotateCw } from 'lucide-react'

const statusContent = {
  loading: { label: 'Connecting to Stellar', icon: LoaderCircle },
  success: { label: 'Stellar service online', icon: Check },
  error: { label: 'Service connection issue', icon: AlertCircle },
}

export function HealthStatus({ health, onRetry }) {
  const content = statusContent[health.status]
  const Icon = content.icon

  return (
    <div
      className={`service-status service-status--${health.status}`}
      aria-live="polite"
      aria-busy={health.status === 'loading'}
    >
      <Icon
        className={health.status === 'loading' ? 'icon-spin' : ''}
        size={16}
        aria-hidden="true"
      />
      <span>{content.label}</span>
      {health.status === 'error' && (
        <button
          className="service-status__retry"
          type="button"
          onClick={onRetry}
          aria-label="Retry Stellar service connection"
          title={health.error}
        >
          <RotateCw size={14} aria-hidden="true" />
        </button>
      )}
    </div>
  )
}
