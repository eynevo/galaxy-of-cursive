import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './themes/ThemeContext';

// Pages
import { Splash } from './pages/Splash';
import { ProfileSelect } from './pages/ProfileSelect';
import { ProfileCreate } from './pages/ProfileCreate';
import { MainMenu } from './pages/MainMenu';
import { LetterGalaxy } from './pages/LetterGalaxy';
import { LetterLesson } from './pages/LetterLesson';
import { PracticePage } from './pages/PracticePage';
import { Collection } from './pages/Collection';
import { FreeWrite } from './pages/FreeWrite';
import { PinEntry } from './pages/parent/PinEntry';
import { ParentDashboard } from './pages/parent/Dashboard';
import { ChildDetail } from './pages/parent/ChildDetail';
import { ParentSettings } from './pages/parent/Settings';

function App() {
  return (
    <BrowserRouter basename="/galaxy-of-cursive">
      <ThemeProvider>
        <Routes>
          {/* Splash and onboarding */}
          <Route path="/" element={<Splash />} />
          <Route path="/profiles" element={<ProfileSelect />} />
          <Route path="/create-profile" element={<ProfileCreate />} />

          {/* Main app */}
          <Route path="/menu" element={<MainMenu />} />
          <Route path="/galaxy" element={<LetterGalaxy />} />
          <Route path="/lesson/:letterId" element={<LetterLesson />} />
          <Route path="/practice/:letterId" element={<PracticePage />} />
          <Route path="/collection" element={<Collection />} />
          <Route path="/freewrite" element={<FreeWrite />} />

          {/* Parent section */}
          <Route path="/parent/pin" element={<PinEntry />} />
          <Route path="/parent/dashboard" element={<ParentDashboard />} />
          <Route path="/parent/child/:profileId" element={<ChildDetail />} />
          <Route path="/parent/settings" element={<ParentSettings />} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;
