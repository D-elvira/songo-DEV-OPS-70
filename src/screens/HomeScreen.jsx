// ============================================================
// src/screens/HomeScreen.jsx
// ÉCRAN D'ACCUEIL — Menu principal du jeu Songo 70.
// ============================================================

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../theme/colors';
import { rustic } from '../theme/rusticStyles';
import { audioManager } from '../logic/audioManager';
import VolumeBar from '../components/VolumeBar';


// ──────────────────────────────────────────
// Handler : Lancer une nouvelle partie
// ──────────────────────────────────────────
export default function HomeScreen({ onStartGame }) {
  const [settingsVisible, setSettingsVisible] = React.useState(false);
  const [musicVol, setMusicVol] = React.useState(0.5);
  const [sfxVol, setSfxVol] = React.useState(1.0);
  const insets = useSafeAreaInsets();

  const handleStartGame = (mode) => {
    audioManager.playButtonSound();
    onStartGame(mode);
  };
 
  const handleMusicVolume = (vol) => {
    setMusicVol(vol);
    audioManager.setMusicVolume(vol);
  };

  const handleSfxVolume = (vol) => {
    setSfxVol(vol);
    audioManager.setSfxVolume(vol);
    audioManager.playGraineSound();
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      
      {/* ====== MODAL PARAMÈTRES ====== */}
      <Modal visible={settingsVisible} transparent={true} animationType="fade" statusBarTranslucent={true}>
        <View style={styles.modalOverlay}>
          <View style={[rustic.card, styles.menuCard]}>
            <Text style={styles.menuTitle}>PARAMETRES</Text>
            <View style={styles.menuSeparator} />

            <VolumeBar label="Volume Musique" value={musicVol} onChange={handleMusicVolume} />
            <VolumeBar label="Effets (SFX)" value={sfxVol} onChange={handleSfxVolume} />

            <View style={styles.menuSeparator} />

            <TouchableOpacity 
              style={[rustic.btn, rustic.btnSuccess, { marginBottom: 0 }]}
              onPress={() => { audioManager.playButtonSound(); setSettingsVisible(false); }}
              activeOpacity={0.7}>
              <Text style={rustic.btnText}>FERMER</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <View style={styles.centerContent}>

        {/* ══════ TITRE PIXEL-ART SUPERPOSÉ ══════ */}
        <View style={styles.titleBlock}>
          <Text style={[styles.titleBase, styles.titleShadow3]}>SONGO 70</Text>
          <Text style={[styles.titleBase, styles.titleShadow2]}>SONGO 70</Text>
          <Text style={[styles.titleBase, styles.titleShadow1]}>SONGO 70</Text>
          <Text style={[styles.titleBase, styles.titleFront]}>SONGO 70</Text>
        </View>

        <Text style={styles.editionText}>DevOps 70 EDITION</Text>

        {/* ══════ CARTE RUSTIQUE — BOUTONS ══════ */}
        <View style={[rustic.card, styles.menuCard]}>

          <TouchableOpacity
            style={[rustic.btn]}
            onPress={() => handleStartGame('pvp')}
            activeOpacity={0.7}>
            <Text style={rustic.btnText}>JOUER (1 VS 1)</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[rustic.btn, rustic.btnInfo]}
            onPress={() => handleStartGame('ia')}
            activeOpacity={0.7}>
            <Text style={rustic.btnText}>JOUER VS IA</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[rustic.btn, { marginBottom: 0, backgroundColor: 'transparent', borderColor: colors.textInactive }]}
            onPress={() => { audioManager.playButtonSound(); setSettingsVisible(true); }}
            activeOpacity={0.7}>
            <Text style={[rustic.btnText, { color: colors.textInactive }]}>PARAMETRES</Text>
          </TouchableOpacity>
        </View>

      </View>
    </View>
  );
}


const styles = StyleSheet.create({
  // ══════ CONTENEUR PRINCIPAL ══════
  container: {
    flex: 1,
    backgroundColor: '#1a0e06',  // Brun très sombre (pas noir pur)
  },

  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // ══════ TITRE PIXEL-ART SUPERPOSÉ ══════
  // 4 couches de texte empilées avec position: absolute
  // pour créer un effet de profondeur 3D pixel-art.
  titleBlock: {
    position: 'relative',
    width: '90%',
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  titleBase: {
    position: 'absolute',
    fontFamily: 'monospace',
    fontSize: 58,
    fontWeight: '900',
    letterSpacing: 4,
  },
  // Couche 3 — la plus profonde (noir)
  titleShadow3: {
    color: '#1a0a00',
    transform: [{ translateX: 6 }, { translateY: 6 }],
  },
  // Couche 2 — profondeur moyenne (brun sombre)
  titleShadow2: {
    color: '#5a2d00',
    transform: [{ translateX: 4 }, { translateY: 4 }],
  },
  // Couche 1 — ombre proche (orange)
  titleShadow1: {
    color: colors.holeBorder,
    transform: [{ translateX: 2 }, { translateY: 2 }],
  },
  // Couche 0 — texte principal (or brillant)
  titleFront: {
    color: colors.textActive,
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 0,
  },

  editionText: {
    color: colors.textMain,
    fontFamily: 'monospace',
    fontSize: 16,
    letterSpacing: 5,
    marginTop: 15,
    marginBottom: 40,
    textAlign: 'center',
    opacity: 0.6,
  },

  // ══════ CARTE DES BOUTONS ══════
  menuCard: {
    width: '65%',
    maxWidth: 450,
    padding: 30,
    alignItems: 'center',
  },
  
  // ====== MODAL PARAMÈTRES ======
  modalOverlay: {
    flex: 1,
    backgroundColor: colors.overlayMedium,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuTitle: {
    color: colors.textActive,
    fontFamily: 'monospace',
    fontSize: 22,
    fontWeight: 'bold',
    letterSpacing: 2,
    textShadowColor: '#000',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 0,
  },
  menuSeparator: {
    width: '70%',
    height: 2,
    backgroundColor: colors.cardBorder,
    marginVertical: 20,
    opacity: 0.4,
  },
});