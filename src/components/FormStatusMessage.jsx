export default function FormStatusMessage({ status, message, actionHref, actionLabel }) {
  if (!message) return null

  const styles = {
    loading: 'border-petrol-100 bg-petrol-50 text-petrol-900',
    success: 'border-health-100 bg-health-50 text-health-700',
    error: 'border-amber-200 bg-amber-50 text-amber-900',
  }

  return (
    <div className={`rounded-2xl border p-4 text-base font-bold leading-7 ${styles[status] || styles.loading}`}>
      <p>{message}</p>
      {actionHref && (
        <a
          href={actionHref}
          target="_blank"
          rel="noreferrer"
          className="mt-3 inline-flex min-h-12 items-center rounded-xl bg-white px-5 py-3 font-black text-petrol-900 shadow-sm transition hover:-translate-y-0.5"
        >
          {actionLabel || 'Continuar por WhatsApp'}
        </a>
      )}
    </div>
  )
}
