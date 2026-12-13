import { AppShell } from '@astryxdesign/core/AppShell'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Theme } from '@astryxdesign/core/theme'
import { RouterProvider } from 'react-router/dom'
import { defaultThemeSlug, themes } from './astryx-themes'
import { router } from './router'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
})

function App() {
  return (
    <Theme theme={themes[defaultThemeSlug]} mode="dark">
      <QueryClientProvider client={queryClient}>
        <AppShell height="auto" contentPadding={0}>
          <RouterProvider router={router} />
        </AppShell>
      </QueryClientProvider>
    </Theme>
  )
}

export default App
