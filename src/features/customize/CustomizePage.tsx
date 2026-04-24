import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { FlowShell } from '../../components/ui/FlowShell'
import { usePhotoboothFlow } from '../photobooth-flow/PhotoboothFlowContext'

export function CustomizePage() {
  const { state, setCustomization } = usePhotoboothFlow()
  const navigate = useNavigate()

  const borderClass = useMemo(() => {
    if (state.customization.borderStyle === 'thick') return 'border-[12px]'
    if (state.customization.borderStyle === 'film') return 'border-4 border-dashed'
    return 'border-2'
  }, [state.customization.borderStyle])

  return (
    <FlowShell>
      <section className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr]">
        <aside className="rounded-3xl border border-zinc-800 bg-zinc-950 p-5">
          <h2 className="text-2xl font-semibold">Customize</h2>
          <div className="mt-5 space-y-5 text-sm">
            <label className="block space-y-2">
              <span className="text-zinc-400">Frame style</span>
              <select
                className="w-full rounded-lg border border-zinc-700 bg-black p-2"
                value={state.customization.borderStyle}
                onChange={(event) =>
                  setCustomization({
                    borderStyle: event.target.value as 'clean' | 'thick' | 'film',
                  })
                }
              >
                <option value="clean">Clean</option>
                <option value="thick">Thick</option>
                <option value="film">Film</option>
              </select>
            </label>
            <label className="flex items-center justify-between">
              <span className="text-zinc-400">Show date</span>
              <input
                type="checkbox"
                checked={state.customization.showDate}
                onChange={(event) => setCustomization({ showDate: event.target.checked })}
              />
            </label>
            <label className="block space-y-2">
              <span className="text-zinc-400">Zoom</span>
              <input
                type="range"
                min={0.85}
                max={1.15}
                step={0.01}
                value={state.customization.stripScale}
                onChange={(event) => setCustomization({ stripScale: Number(event.target.value) })}
                className="w-full"
              />
            </label>
          </div>
          <button
            type="button"
            className="mt-8 w-full rounded-full bg-white py-3 font-semibold text-black"
            onClick={() => navigate('/export')}
          >
            Done
          </button>
        </aside>
        <div className="flex items-center justify-center rounded-3xl border border-zinc-800 bg-zinc-950 p-8">
          <div className={`max-h-[30rem] overflow-auto rounded-3xl border-black bg-white p-3 ${borderClass}`}>
            <div className="space-y-3">
              {state.capturedPhotos.map((photo) => (
                <img
                  key={photo.id}
                  src={photo.dataUrl}
                  alt="Captured strip slot"
                  className="mx-auto w-56 rounded-lg object-cover"
                  style={{ transform: `scale(${state.customization.stripScale})` }}
                />
              ))}
            </div>
            {state.customization.showDate && (
              <p className="mt-4 text-center text-sm text-black">{new Date().toLocaleDateString()}</p>
            )}
          </div>
        </div>
      </section>
    </FlowShell>
  )
}
