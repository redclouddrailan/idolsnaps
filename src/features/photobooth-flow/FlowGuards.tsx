import { Navigate, Outlet } from 'react-router-dom'
import { usePhotoboothFlow } from './PhotoboothFlowContext'

export function RequireLayout() {
  const { state } = usePhotoboothFlow()
  if (!state.selectedLayout) {
    return <Navigate to="/layout" replace />
  }
  return <Outlet />
}

export function RequireCapturedPhotos() {
  const { state } = usePhotoboothFlow()
  if (!state.selectedLayout) {
    return <Navigate to="/layout" replace />
  }
  if (state.capturedPhotos.length < state.selectedLayout.slots) {
    return <Navigate to="/capture" replace />
  }
  return <Outlet />
}
