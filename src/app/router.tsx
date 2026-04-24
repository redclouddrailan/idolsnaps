import { createBrowserRouter } from 'react-router-dom'
import { CapturePage } from '../features/capture/CapturePage'
import { CustomizePage } from '../features/customize/CustomizePage'
import { ExportPage } from '../features/export/ExportPage'
import { LandingPage } from '../features/landing/LandingPage'
import { LayoutPage } from '../features/layout/LayoutPage'
import { RequireCapturedPhotos, RequireLayout } from '../features/photobooth-flow/FlowGuards'
import { ReviewPage } from '../features/review/ReviewPage'

export const appRouter = createBrowserRouter([
  { path: '/', element: <LandingPage /> },
  { path: '/layout', element: <LayoutPage /> },
  {
    element: <RequireLayout />,
    children: [{ path: '/capture', element: <CapturePage /> }],
  },
  {
    element: <RequireCapturedPhotos />,
    children: [
      { path: '/review', element: <ReviewPage /> },
      { path: '/customize', element: <CustomizePage /> },
      { path: '/export', element: <ExportPage /> },
    ],
  },
])
