import { useNavigate } from 'react-router-dom'
import { FlowShell } from '../../components/ui/FlowShell'
import { usePhotoboothFlow } from '../photobooth-flow/PhotoboothFlowContext'

export function ReviewPage() {
  const { state, clearPhotos } = usePhotoboothFlow()
  const navigate = useNavigate()

  return (
    <FlowShell>
      <section>
        <h2 className="text-center text-4xl font-semibold tracking-tight">How do they look?</h2>
        <p className="mt-2 text-center text-zinc-400">
          Review your captures and retake individual photos if needed.
        </p>
        <div className="mx-auto mt-8 grid max-w-4xl gap-4 md:grid-cols-3">
          {state.capturedPhotos.map((photo, index) => (
            <article key={photo.id} className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900">
              <img src={photo.dataUrl} alt={`Captured photo ${index + 1}`} className="h-64 w-full object-cover" />
              <button
                type="button"
                className="m-3 rounded-full border border-zinc-600 px-4 py-2 text-sm"
                onClick={() => navigate(`/capture?retake=${index}`)}
              >
                Retake
              </button>
            </article>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            className="rounded-full border border-zinc-700 px-7 py-3 font-semibold"
            onClick={() => {
              clearPhotos()
              navigate('/capture')
            }}
          >
            Retake All
          </button>
          <button
            type="button"
            className="rounded-full bg-white px-7 py-3 font-semibold text-black"
            onClick={() => navigate('/customize')}
          >
            Looks Good
          </button>
        </div>
      </section>
    </FlowShell>
  )
}
