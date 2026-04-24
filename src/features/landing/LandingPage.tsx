import { useNavigate } from 'react-router-dom'

export function LandingPage() {
  const navigate = useNavigate()

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-black px-6 text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.12),_transparent_55%)]" />
      <div className="relative mx-auto max-w-xl text-center">
        <p className="mb-4 text-sm uppercase tracking-[0.25em] text-zinc-400">Online photobooth</p>
        <h1 className="text-6xl font-bold tracking-tight md:text-7xl">biasSnap</h1>
        <p className="mx-auto mt-6 max-w-md text-zinc-300">
          Catch every moment in a sleek monochrome strip. Free, browser-based, and modern.
        </p>
        <button
          type="button"
          className="mt-10 rounded-full border border-white bg-white px-10 py-3 text-base font-semibold text-black transition hover:bg-transparent hover:text-white"
          onClick={() => navigate('/layout')}
        >
          Start
        </button>
      </div>
    </div>
  )
}
