import * as React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { WelcomePage } from '@/pages/WelcomePage';
import { PresentationPage } from '@/pages/PresentationPage';
import { CharacterSelectionPage } from '@/pages/CharacterSelectionPage';
import { PetSelectionPage } from '@/pages/PetSelectionPage';
import { GamePage } from '@/pages/GamePage';
import { GameProvider } from '@/context/GameContext';

function App() {
  return (
    <div className="min-h-screen bg-primary-lime">
      <GameProvider>
        <Router>
          <Routes>
            <Route path="/" element={<WelcomePage />} />
            <Route path="/presentation" element={<PresentationPage />} />
            <Route path="/character-selection" element={<CharacterSelectionPage />} />
            <Route path="/pet-selection" element={<PetSelectionPage />} />
            <Route path="/game" element={<GamePage />} />
          </Routes>
        </Router>
      </GameProvider>
    </div>
  );
}

export default App;