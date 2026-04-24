import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

interface FlowShellProps {
  children: ReactNode
}

const STEPS = ['Layout', 'Capture', 'Review', 'Customize', 'Your Strip']

export function FlowShell({ children }: FlowShellProps) {
  return (
    <div className="min-h-screen bg-black text-white">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5">
        <Link to="/" className="text-2xl font-bold tracking-tight">
          biasSnap
        </Link>
        <nav className="hidden gap-4 text-sm text-zinc-400 md:flex">
          <Link to="/" className="transition hover:text-white">
            Home
          </Link>
          <a href="https://glimm.pics/" className="transition hover:text-white">
            Inspiration
          </a>
        </nav>
      </header>
      <div className="mx-auto mb-6 flex w-full max-w-6xl items-center justify-center gap-2 px-6 text-xs text-zinc-400 md:text-sm">
        {STEPS.map((step, index) => (
          <div key={step} className="flex items-center gap-2">
            <span className="flex size-6 items-center justify-center rounded-full border border-zinc-700">
              {index + 1}
            </span>
            <span className="hidden md:inline">{step}</span>
            {index < STEPS.length - 1 && <span className="text-zinc-700">-</span>}
          </div>
        ))}
      </div>
      <main className="mx-auto w-full max-w-6xl px-6 pb-12">{children}</main>
    </div>
  )
}
