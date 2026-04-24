import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import { PhotoboothFlowProvider } from './features/photobooth-flow/PhotoboothFlowContext'
import { appRouter } from './app/router'
import './styles/index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PhotoboothFlowProvider>
      <RouterProvider router={appRouter} />
    </PhotoboothFlowProvider>
  </StrictMode>,
)
