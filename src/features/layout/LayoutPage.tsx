import { useNavigate } from 'react-router-dom'
import { FlowShell } from '../../components/ui/FlowShell'
import { usePhotoboothFlow } from '../photobooth-flow/PhotoboothFlowContext'
import { LAYOUT_OPTIONS } from './layouts'

export function LayoutPage() {
  const { state, setLayout } = usePhotoboothFlow()
  const navigate = useNavigate()

  return (
    <FlowShell>
      <section>
        <h2 className="text-center text-4xl font-semibold tracking-tight">Choose your layout</h2>
        <p className="mt-2 text-center text-zinc-400">Pick your photostrip shape before taking photos.</p>
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {LAYOUT_OPTIONS.map((layout) => (
            <button
              key={layout.id}
              type="button"
              className={`rounded-3xl border p-6 text-left transition ${
                state.selectedLayout?.id === layout.id
                  ? 'border-white bg-zinc-900'
                  : 'border-zinc-800 bg-zinc-950 hover:border-zinc-500'
              }`}
              onClick={() => setLayout(layout)}
            >
              <p className="text-lg font-semibold">{layout.name}</p>
              <p className="mt-1 text-sm text-zinc-400">{layout.description}</p>
              <p className="mt-6 text-xs uppercase tracking-[0.2em] text-zinc-500">{layout.slots} slots</p>
            </button>
          ))}
        </div>
        <div className="mt-10 text-center">
          <button
            type="button"
            disabled={!state.selectedLayout}
            className="rounded-full bg-white px-8 py-3 font-semibold text-black disabled:cursor-not-allowed disabled:opacity-40"
            onClick={() => navigate('/capture')}
          >
            Continue
          </button>
        </div>
      </section>
    </FlowShell>
  )
}
