import '@mantine/core/styles.css'
import './main.css'
import './i18n/config'

import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { MantineProvider } from '@mantine/core'
import App from './App'
import theme from './theme'

const rootElement = document.getElementById('root')
if (!rootElement) throw new Error('Root element not found')

createRoot(rootElement).render(
  <StrictMode>
    <MantineProvider theme={theme}>
      <Suspense fallback={null}>
        <App />
      </Suspense>
    </MantineProvider>
  </StrictMode>
)
