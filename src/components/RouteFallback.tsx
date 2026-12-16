/**
 * Suspense fallback while a route chunk loads. Usually invisible (chunks are
 * small and prefetched); holds the page height so the footer doesn't jump, and
 * fades in a soft aura dot only if loading takes noticeably long.
 */
function RouteFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-screen items-center justify-center"
    >
      <span className="sr-only">Loading</span>
      <span
        aria-hidden
        className="h-2 w-2 animate-pulse rounded-full bg-aura-300 opacity-0 [animation-delay:400ms]"
      />
    </div>
  )
}

export default RouteFallback
