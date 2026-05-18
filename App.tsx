import React, { useState, useEffect, useRef } from 'react';
import { StatusBar, AppState } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import CguScreen from './src/screens/CguScreen';
import HomeScreen from './src/screens/HomeScreen';
import GameScreen from './src/screens/GameScreen';
import { audioManager } from './src/logic/audioManager';

export default function App() {
  const [cguAccepted, setCguAccepted] = useState(false);
  const [currentScreen, setCurrentScreen] = useState('menu');
  const [gameMode, setGameMode] = useState('pvp'); // 'pvp' ou 'ia'
  const appState = useRef(AppState.currentState);

  useEffect(() => {
    audioManager.init();

    const subscription = AppState.addEventListener('change', (nextState) => {
      if (appState.current === 'active' && nextState.match(/inactive|background/)) {
        audioManager.stopMusic();
      }
      if (appState.current.match(/inactive|background/) && nextState === 'active') {
        if (cguAccepted) {
          audioManager.startMusic();
        }
      }
      appState.current = nextState;
    });

    return () => {
      subscription.remove();
      audioManager.release();
    };
  }, [cguAccepted]);

  const handleBackToMenu = () => {
    audioManager.stopMusic();
    setCurrentScreen('menu');
  };

  const handleStartGame = (mode) => {
    setGameMode(mode);
    setCurrentScreen('game');
  };

  const renderScreen = () => {
    if (!cguAccepted) {
      return <CguScreen onAccept={() => setCguAccepted(true)} />;
    }

    if (currentScreen === 'menu') {
      return <HomeScreen onStartGame={handleStartGame} />;
    }

    return <GameScreen onBackToMenu={handleBackToMenu} modeIA={gameMode === 'ia'} />;
  };

  return (
    <SafeAreaProvider>
      <StatusBar hidden={true} />
      {renderScreen()}
    </SafeAreaProvider>
  );
}