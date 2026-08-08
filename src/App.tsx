import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { useAuth } from './auth/AuthContext'
import BottomNav from './components/BottomNav'
import Onboarding from './pages/Onboarding'
import Home from './pages/Home'
import HikeActive from './pages/HikeActive'
import HikeSummary from './pages/HikeSummary'
import Rewards from './pages/Rewards'
import Avatar from './pages/Avatar'
import Social from './pages/Social'
import Geocache from './pages/Geocache'
import Settings from './pages/Settings'

const IMMERSIVE_PATHS = ['/onboarding', '/hike/active', '/hike/summary']

function RequireFamily({ children }: { children: React.ReactNode }) {
  const { family } = useAuth()
  if (!family || family.kids.length === 0) return <Navigate to="/onboarding" replace />
  return <>{children}</>
}

export default function App() {
  const location = useLocation()
  const showNav = !IMMERSIVE_PATHS.includes(location.pathname)

  return (
    <>
      <main className="flex flex-1 flex-col">
        <Routes>
          <Route path="/onboarding" element={<Onboarding />} />
          <Route
            path="/"
            element={
              <RequireFamily>
                <Home />
              </RequireFamily>
            }
          />
          <Route
            path="/hike/active"
            element={
              <RequireFamily>
                <HikeActive />
              </RequireFamily>
            }
          />
          <Route
            path="/hike/summary"
            element={
              <RequireFamily>
                <HikeSummary />
              </RequireFamily>
            }
          />
          <Route
            path="/rewards"
            element={
              <RequireFamily>
                <Rewards />
              </RequireFamily>
            }
          />
          <Route
            path="/avatar"
            element={
              <RequireFamily>
                <Avatar />
              </RequireFamily>
            }
          />
          <Route
            path="/social"
            element={
              <RequireFamily>
                <Social />
              </RequireFamily>
            }
          />
          <Route
            path="/geocache"
            element={
              <RequireFamily>
                <Geocache />
              </RequireFamily>
            }
          />
          <Route
            path="/settings"
            element={
              <RequireFamily>
                <Settings />
              </RequireFamily>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      {showNav && <BottomNav />}
    </>
  )
}
