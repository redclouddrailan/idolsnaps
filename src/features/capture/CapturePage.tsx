import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { FlowShell } from '../../components/ui/FlowShell'
import { usePhotoboothFlow } from '../photobooth-flow/PhotoboothFlowContext'

export function CapturePage() {
  const { state, setPhotoAtIndex } = usePhotoboothFlow()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const retakeIndexParam = Number(searchParams.get('retake'))
  const initialSlot = Number.isInteger(retakeIndexParam) ? retakeIndexParam : state.capturedPhotos.length
  const [currentSlot, setCurrentSlot] = useState(initialSlot)
  const [countdown, setCountdown] = useState<number | null>(null)
  const [cameraError, setCameraError] = useState<string | null>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const streamRef = useRef<MediaStream | null>(null)

  const requiredSlots = state.selectedLayout?.slots ?? 0
  const isComplete = useMemo(
    () => state.selectedLayout && state.capturedPhotos.length >= state.selectedLayout.slots,
    [state.selectedLayout, state.capturedPhotos.length],
  )

  useEffect(() => {
    const start = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } })
        streamRef.current = stream
        if (videoRef.current) {
          videoRef.current.srcObject = stream
        }
      } catch {
        setCameraError('Camera permission is needed to continue.')
      }
    }
    void start()

    return () => {
      streamRef.current?.getTracks().forEach((track) => track.stop())
    }
  }, [])

  const captureSlot = () => {
    if (!videoRef.current) return
    setCountdown(3)
    let tick = 3
    const interval = window.setInterval(() => {
      tick -= 1
      if (tick === 0) {
        window.clearInterval(interval)
        setCountdown(null)
        const canvas = document.createElement('canvas')
        canvas.width = videoRef.current!.videoWidth
        canvas.height = videoRef.current!.videoHeight
        const ctx = canvas.getContext('2d')
        if (!ctx) return
        ctx.drawImage(videoRef.current!, 0, 0)
        const dataUrl = canvas.toDataURL('image/jpeg', 0.92)
        setPhotoAtIndex(currentSlot, { id: `${Date.now()}-${currentSlot}`, dataUrl })
        if (currentSlot + 1 < requiredSlots) {
          setCurrentSlot((value) => value + 1)
        } else {
          navigate('/review')
        }
      } else {
        setCountdown(tick)
      }
    }, 1000)
  }

  return (
    <FlowShell>
      <section className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950">
          {cameraError ? (
            <div className="p-8 text-zinc-300">{cameraError}</div>
          ) : (
            <div className="relative">
              <video ref={videoRef} autoPlay muted playsInline className="h-[28rem] w-full object-cover" />
              {countdown && (
                <div className="absolute inset-0 grid place-items-center bg-black/40 text-7xl font-bold">
                  {countdown}
                </div>
              )}
            </div>
          )}
        </div>
        <div>
          <h2 className="text-3xl font-semibold">Take photos</h2>
          <p className="mt-2 text-zinc-400">
            Capture slot {Math.min(currentSlot + 1, requiredSlots)} of {requiredSlots}
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3">
            {Array.from({ length: requiredSlots }).map((_, index) => (
              <div key={index} className="aspect-[3/4] overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900">
                {state.capturedPhotos[index] ? (
                  <img
                    src={state.capturedPhotos[index].dataUrl}
                    alt={`Captured slot ${index + 1}`}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="grid h-full place-items-center text-sm text-zinc-500">Slot {index + 1}</div>
                )}
              </div>
            ))}
          </div>
          <div className="mt-8 flex gap-3">
            <button
              type="button"
              onClick={captureSlot}
              className="rounded-full bg-white px-6 py-3 font-semibold text-black"
              disabled={Boolean(cameraError)}
            >
              Capture
            </button>
            <button
              type="button"
              onClick={() => navigate('/review')}
              disabled={!isComplete}
              className="rounded-full border border-zinc-700 px-6 py-3 font-semibold disabled:cursor-not-allowed disabled:opacity-40"
            >
              Review
            </button>
          </div>
        </div>
      </section>
    </FlowShell>
  )
}
