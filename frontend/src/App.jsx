import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import Portfolio from './Portfolio';
import AuthenSight from './pages/AuthenSight';
import Socialite from './pages/Socialite';
import CodingProfiles from './pages/CodingProfiles';
import DevProfile from './pages/DevProfile';
import ProjectPage from './pages/ProjectPage';


function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Portfolio />}
        />

        <Route
          path="/authensight"
          element={<AuthenSight />}
        />


        <Route
          path="/socialite"
          element={<Socialite />}
        />


        <Route
          path="/coding-profiles"
          element={<CodingProfiles />}
        />

        <Route
          path="/dev.yash.json"
          element={<DevProfile />}
        />

        <Route
          path="/dev.yash.md"
          element={<Navigate to="/dev.yash.json" replace />}
        />

        <Route
          path="/project/:slug"
          element={<ProjectPage />}
        />

      </Routes>

    </BrowserRouter>
  );
}


export default App;