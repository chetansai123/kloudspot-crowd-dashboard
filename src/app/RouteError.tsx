export function RouteError() {
  return (
    <div role="alert" className="grid min-h-96 place-content-center justify-items-center gap-3 p-6">
      <h1 className="text-lg font-medium">Something went wrong</h1>
      <p className="text-sm text-muted">This page could not be loaded. Reload to try again.</p>
      <button
        type="button"
        onClick={() => window.location.reload()}
        className="rounded-md bg-brand px-4 py-2 text-sm font-medium text-white"
      >
        Reload
      </button>
    </div>
  )
}
