import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FlowShell } from '../../components/ui/FlowShell'
import { composeStripDataUrl } from '../../shared/strip'
import { usePhotoboothFlow } from '../photobooth-flow/PhotoboothFlowContext'

interface UploadProvider {
  uploadImage: (dataUrl: string) => Promise<{ shareUrl: string }>
}

class StubUploadProvider implements UploadProvider {
  async uploadImage() {
    return Promise.resolve({ shareUrl: '' })
  }
}

const ENABLE_CLOUD_UPLOAD = false
const uploadProvider: UploadProvider = new StubUploadProvider()

export function ExportPage() {
  const { state, resetAll } = usePhotoboothFlow()
  const navigate = useNavigate()
  const [renderedDataUrl, setRenderedDataUrl] = useState<string>('')
  const [isRendering, setIsRendering] = useState(true)

  useEffect(() => {
    const render = async () => {
      setIsRendering(true)
      const dataUrl = await composeStripDataUrl({
        photos: state.capturedPhotos,
        customization: state.customization,
      })
      setRenderedDataUrl(dataUrl)
      setIsRendering(false)
    }
    void render()
  }, [state.capturedPhotos, state.customization])

  const saveImage = () => {
    const link = document.createElement('a')
    link.href = renderedDataUrl
    link.download = `biassnap-${Date.now()}.jpg`
    link.click()
  }

  const shareImage = async () => {
    if (!renderedDataUrl) return
    if (navigator.share) {
      const response = await fetch(renderedDataUrl)
      const blob = await response.blob()
      const file = new File([blob], 'biassnap.jpg', { type: blob.type })
      await navigator.share({ files: [file], title: 'biasSnap strip' })
      return
    }
    window.alert('Sharing is not available in this browser.')
  }

  const cloudUpload = async () => {
    if (!ENABLE_CLOUD_UPLOAD) {
      window.alert('Cloud upload is not enabled yet.')
      return
    }
    const result = await uploadProvider.uploadImage(renderedDataUrl)
    if (result.shareUrl) {
      window.open(result.shareUrl, '_blank', 'noopener,noreferrer')
    }
  }

  return (
    <FlowShell>
      <section className="grid gap-8 lg:grid-cols-[0.6fr_1.4fr]">
        <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-4">
          {isRendering ? (
            <div className="grid h-[30rem] place-items-center text-zinc-400">Rendering strip...</div>
          ) : (
            <img src={renderedDataUrl} alt="Final photostrip" className="mx-auto h-[30rem] rounded-xl object-contain" />
          )}
        </div>
        <div>
          <h2 className="text-4xl font-semibold tracking-tight">Your strip is ready</h2>
          <p className="mt-2 text-zinc-400">Save and share your monochrome biasSnap photobooth strip.</p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <button type="button" className="rounded-full bg-white px-6 py-3 font-semibold text-black" onClick={saveImage}>
              Save as JPG
            </button>
            <button type="button" className="rounded-full border border-zinc-700 px-6 py-3 font-semibold" onClick={shareImage}>
              Share
            </button>
            <button type="button" className="rounded-full border border-zinc-700 px-6 py-3 font-semibold" onClick={cloudUpload}>
              Upload (coming soon)
            </button>
            <button
              type="button"
              className="rounded-full border border-zinc-700 px-6 py-3 font-semibold"
              onClick={() => navigate('/customize')}
            >
              Back to Customize
            </button>
          </div>
          <button
            type="button"
            className="mt-10 rounded-full border border-zinc-700 px-8 py-3"
            onClick={() => {
              resetAll()
              navigate('/')
            }}
          >
            New Style
          </button>
        </div>
      </section>
    </FlowShell>
  )
}
