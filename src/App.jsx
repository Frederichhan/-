import { BrowserRouter, Outlet, Route, Routes } from 'react-router-dom'
import BottomNav from './components/BottomNav'
import Home from './pages/Home'
import ViewerAnalysis from './pages/ViewerAnalysis'
import DeepNightRadio from './pages/ViewerAnalysis/DeepNightRadio'
import FanCRM from './pages/ViewerAnalysis/FanCRM'
import LiveLearning from './pages/LiveLearning'
import FormulaCards from './pages/LiveLearning/FormulaCards'
import DrillSelection from './pages/LiveLearning/Drill/DrillSelection'
import DrillInterface from './pages/LiveLearning/Drill/DrillInterface'
import Diagnosis from './pages/LiveLearning/Drill/Diagnosis'
import Notebook from './pages/LiveLearning/Drill/Notebook'
import IdleSharing from './pages/IdleSharing'
import PostIdle from './pages/IdleSharing/PostIdle'
import Profile from './pages/Profile'

function AppShell() {
  return (
    <div className="app-shell">
      <main className="app-main">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route path="/" element={<Home />} />
          <Route path="/viewer-analysis" element={<ViewerAnalysis />} />
          <Route path="/viewer-analysis/crm" element={<FanCRM />} />
          <Route path="/viewer-analysis/deep-night" element={<DeepNightRadio />} />
          <Route path="/live-learning" element={<LiveLearning />} />
          <Route path="/live-learning/formulas" element={<FormulaCards />} />
          <Route path="/live-learning/drill" element={<DrillSelection />} />
          <Route path="/live-learning/drill/notebook" element={<Notebook />} />
          <Route
            path="/live-learning/drill/:levelId/practice"
            element={<DrillInterface />}
          />
          <Route
            path="/live-learning/drill/:levelId/diagnosis"
            element={<Diagnosis />}
          />
          <Route path="/idle-sharing" element={<IdleSharing />} />
          <Route path="/idle-sharing/post" element={<PostIdle />} />
          <Route path="/profile" element={<Profile />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
