import { AppShell } from '@mantine/core'
import { HashRouter, Route, Routes } from 'react-router-dom'
import Navigation from './components/Navigation'
import About from './pages/About'
import Home from './pages/Home'

const App = () => (
  <HashRouter>
    <AppShell header={{ height: 60 }} padding="md">
      <AppShell.Header>
        <Navigation />
      </AppShell.Header>

      <AppShell.Main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </AppShell.Main>
    </AppShell>
  </HashRouter>
)

export default App
