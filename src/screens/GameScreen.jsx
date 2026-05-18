// ============================================================
// src/screens/GameScreen.jsx
// ÉCRAN DE JEU — Le plateau Songo et toute l'interface en jeu.
//
// Structure :
//   1. VolumeBar     — Barre de volume pixel-art (sous-composant)
//   2. GameScreen    — Écran principal avec header, plateau, footer
//   3. Modal MENU    — Paramètres (volume + continuer/quitter)
//   4. Modal RÈGLES  — Affiché via le bouton "?"
// ============================================================

import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Hole from '../components/Hole';
import { colors } from '../theme/colors';
import { rustic } from '../theme/rusticStyles';
import { jouerCoupSongo } from '../logic/moteurSongo';
import { audioManager } from '../logic/audioManager';
import { choisirCoupIA } from '../logic/iaSongo';
import RulesScreen from './RulesScreen';
import VolumeBar from '../components/VolumeBar';





// ──────────────────────────────────────────
// ÉCRAN PRINCIPAL : Le jeu
// ──────────────────────────────────────────
export default function GameScreen({ onBackToMenu, modeIA = false }) {

  // --- État du jeu ---
  const [etatDuJeu, setEtatDuJeu] = useState([5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5]);
  const [scores, setScores] = useState([0, 0]);
  const [tourCourant, setTourCourant] = useState(1);
  const [vainqueur, setVainqueur] = useState(null);

  // --- État des modals ---
  const [menuVisible, setMenuVisible] = useState(false);
  const [rulesVisible, setRulesVisible] = useState(false);

  // --- État du volume ---
  const [musicVol, setMusicVol] = useState(0.5);
  const [sfxVol, setSfxVol] = useState(1.0);

  // --- Safe area insets ---
  const insets = useSafeAreaInsets();


  // ──────────────────────────────────────────
  // Handler : Jouer un coup (humain OU IA)
  // ──────────────────────────────────────────
  const jouerCoup = useCallback((index) => {
    audioManager.playGraineSound();
    const resultat = jouerCoupSongo(etatDuJeu, scores, index, tourCourant);
    if (!resultat.invalide) {
      setEtatDuJeu(resultat.plateau);
      setScores(resultat.scores);
      setTourCourant(resultat.prochainTour);

      if (resultat.scores[0] >= 36) setVainqueur(1);
      else if (resultat.scores[1] >= 36) setVainqueur(2);
    }
  }, [etatDuJeu, scores, tourCourant]);


  // ──────────────────────────────────────────
  // IA : Joue automatiquement quand c'est son tour
  // ──────────────────────────────────────────
  useEffect(() => {
    // L'IA est le Joueur 2, elle joue uniquement en mode IA
    if (!modeIA || tourCourant !== 2 || vainqueur !== null) return;

    // Petit délai pour que le coup semble "réfléchi"
    const timer = setTimeout(() => {
      const meilleurCoup = choisirCoupIA(etatDuJeu, scores, 2);
      if (meilleurCoup >= 0) {
        jouerCoup(meilleurCoup);
      }
    }, 600);

    return () => clearTimeout(timer);
  }, [modeIA, tourCourant, vainqueur, etatDuJeu, scores, jouerCoup]);


  // ──────────────────────────────────────────
  // Handler : Rejouer une partie
  // ──────────────────────────────────────────
  const resetPartie = () => {
    audioManager.playButtonSound();
    setEtatDuJeu([5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5]);
    setScores([0, 0]);
    setTourCourant(1);
    setVainqueur(null);
  };


  // ──────────────────────────────────────────
  // Handler : Changer le volume musique
  // ──────────────────────────────────────────
  const handleMusicVolume = (vol) => {
    setMusicVol(vol);
    audioManager.setMusicVolume(vol);
  };


  // ──────────────────────────────────────────
  // Handler : Changer le volume SFX
  // ──────────────────────────────────────────
  const handleSfxVolume = (vol) => {
    setSfxVol(vol);
    audioManager.setSfxVolume(vol);
    audioManager.playGraineSound();
  };


  // ══════════════════════════════════════════
  // RENDU
  // ══════════════════════════════════════════
  return (
    <View style={styles.container}>

      {/* ====== MODAL VICTOIRE ====== */}
      <Modal visible={vainqueur !== null} transparent={true} animationType="fade" statusBarTranslucent={true}>
        <View style={styles.modalOverlay}>
          <View style={[rustic.card, styles.victoryCard]}>
            <Text style={styles.victoryTitle}>FIN DU JEU</Text>
            <View style={styles.menuSeparator} />

            <Text style={styles.victoryWinner}>
              LE JOUEUR {vainqueur} A GAGNÉ !
            </Text>
            <Text style={styles.victoryScore}>
              Score final : {scores[0]} - {scores[1]}
            </Text>

            <View style={styles.menuSeparator} />

            <TouchableOpacity
              style={[rustic.btn, rustic.btnSuccess]}
              onPress={resetPartie}
              activeOpacity={0.7}>
              <Text style={rustic.btnText}>REJOUER UNE PARTIE</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[rustic.btn, rustic.btnDanger, { marginBottom: 0 }]}
              onPress={() => { audioManager.playButtonSound(); onBackToMenu(); }}
              activeOpacity={0.7}>
              <Text style={rustic.btnText}>RETOUR AU MENU</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
      
      {/* ====== MODAL MENU (Volume + Continuer/Quitter) ====== */}
      <Modal visible={menuVisible} transparent={true} animationType="fade" statusBarTranslucent={true}>
        <View style={styles.modalOverlay}>
          <View style={[rustic.card, styles.menuCard]}>
            <Text style={styles.menuTitle}>PARAMÈTRES</Text>
            <View style={styles.menuSeparator} />

            <VolumeBar label="Volume Musique" value={musicVol} onChange={handleMusicVolume} />
            <VolumeBar label="Effets (SFX)" value={sfxVol} onChange={handleSfxVolume} />

            <View style={styles.menuSeparator} />

            <TouchableOpacity 
              style={[rustic.btn, rustic.btnInfo]}
              onPress={() => { audioManager.playButtonSound(); setMenuVisible(false); }}
              activeOpacity={0.7}>
              <Text style={rustic.btnText}>CONTINUER</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[rustic.btn, rustic.btnDanger, { marginBottom: 0 }]}
              onPress={() => { audioManager.playButtonSound(); onBackToMenu(); }}
              activeOpacity={0.7}>
              <Text style={rustic.btnText}>QUITTER LA PARTIE</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* ====== MODAL RÈGLES (bouton "?") ====== */}
      <RulesScreen visible={rulesVisible} onClose={() => setRulesVisible(false)} />

      {/* ====== HEADER PLEINE LARGEUR ====== */}
      {/* On utilise un View normal (pas SafeAreaView) pour couvrir      */}
      {/* toute la largeur. Le paddingTop absorbe la caméra du Pixel 7.  */}
      <View style={[styles.header, { paddingTop: insets.top + 8 }]}>

        {/* Bouton MENU */}
        <TouchableOpacity 
          style={styles.headerMenuBtn}
          onPress={() => { audioManager.playButtonSound(); setMenuVisible(true); }}
          activeOpacity={0.7}>
          <Text style={styles.headerMenuText}>MENU</Text>
        </TouchableOpacity>

        {/* Scores centraux */}
        <View style={styles.scoreboard}>
          <View style={[styles.scoreBlock, tourCourant === 2 ? styles.scoreActive : styles.scoreInactive]}>
            <Text style={[styles.scoreLabel, tourCourant === 2 && styles.scoreLabelActive]}>{modeIA ? 'IA' : 'J2'}</Text>
            <Text style={[styles.scoreValue, tourCourant === 2 && styles.scoreValueActive]}>{scores[1]}</Text>
          </View>

          <Text style={styles.vsText}>•</Text>

          <View style={[styles.scoreBlock, tourCourant === 1 ? styles.scoreActive : styles.scoreInactive]}>
            <Text style={[styles.scoreLabel, tourCourant === 1 && styles.scoreLabelActive]}>J1</Text>
            <Text style={[styles.scoreValue, tourCourant === 1 && styles.scoreValueActive]}>{scores[0]}</Text>
          </View>
        </View>

        {/* Bouton "?" cercle rustique */}
        <TouchableOpacity 
          style={styles.helpCircle}
          onPress={() => { audioManager.playButtonSound(); setRulesVisible(true); }}
          activeOpacity={0.7}>
          <Text style={styles.helpText}>?</Text>
        </TouchableOpacity>
      </View>

      {/* ====== LE PLATEAU ====== */}
      <View style={styles.board}>
        
        {/* Rangée du Haut (Joueur 2 — trous 13 à 7) */}
        <View style={styles.row}>
          {[13, 12, 11, 10, 9, 8, 7].map((index) => (
             <Hole 
               key={index} 
               index={index} 
               count={etatDuJeu[index]} 
               isMyCamp={tourCourant === 2}
               onPress={jouerCoup} 
             />
          ))}
        </View>

        {/* Séparateur central (rainure du plateau en bois) */}
        <View style={styles.divider} />

        {/* Rangée du Bas (Joueur 1 — trous 0 à 6) */}
        <View style={styles.row}>
          {[0, 1, 2, 3, 4, 5, 6].map((index) => (
             <Hole 
               key={index} 
               index={index} 
               count={etatDuJeu[index]} 
               isMyCamp={tourCourant === 1}
               onPress={jouerCoup} 
             />
          ))}
        </View>
      </View>

      {/* ====== FOOTER ====== */}
      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 8) }]}>
        <View style={styles.footerPill}>
          <Text style={styles.footerText}>
            {modeIA && tourCourant === 2 ? 'IA RÉFLÉCHIT...' : `TOUR DU JOUEUR ${tourCourant}`}
          </Text>
        </View>
      </View>

    </View>
  );
}


// ══════════════════════════════════════════
// STYLES
// ══════════════════════════════════════════
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.board,
  },

  // ====== HEADER (pleine largeur, bord à bord) ======
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 10,
    backgroundColor: 'rgba(44, 30, 22, 0.75)',
    borderBottomWidth: 2,
    borderBottomColor: colors.cardBorder,
  },
  headerMenuBtn: {
    backgroundColor: colors.cardBg,
    borderWidth: 1.5,
    borderColor: colors.cardBorder,
    borderRadius: 3,
    paddingVertical: 8,
    paddingHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 0.8,
    shadowRadius: 0,
    elevation: 4,
  },
  headerMenuText: {
    color: colors.textMain,
    fontFamily: 'monospace',
    fontWeight: 'bold',
    fontSize: 13,
    letterSpacing: 1,
  },
  helpCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.cardBg,
    borderWidth: 2,
    borderColor: colors.cardBorder,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 0.8,
    shadowRadius: 0,
    elevation: 4,
  },
  helpText: {
    color: colors.holeBorder,
    fontFamily: 'monospace',
    fontSize: 18,
    fontWeight: 'bold',
  },

  // ====== SCORES ======
  scoreboard: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  scoreBlock: {
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 4,
  },
  scoreActive: { opacity: 1 },
  scoreInactive: { opacity: 0.35 },
  scoreLabel: {
    color: colors.textMain,
    fontFamily: 'monospace',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  scoreLabelActive: { color: colors.textActive },
  scoreValue: {
    color: colors.textMain,
    fontFamily: 'monospace',
    fontSize: 24,
    fontWeight: 'bold',
  },
  scoreValueActive: {
    color: colors.textActive,
    textShadowColor: '#000',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 0,
  },
  vsText: {
    color: colors.cardBorder,
    fontFamily: 'monospace',
    fontSize: 18,
    fontWeight: 'bold',
    marginHorizontal: 6,
  },

  // ====== PLATEAU ======
  board: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    paddingVertical: 10,
  },
  divider: {
    height: 6,
    backgroundColor: colors.boardDark,
    marginVertical: 18,
    borderRadius: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.6,
    shadowRadius: 0,
    elevation: 6,
  },

  // ====== FOOTER ======
  footer: {
    alignItems: 'center',
  },
  footerPill: {
    backgroundColor: 'rgba(44, 30, 22, 0.7)',
    borderWidth: 1,
    borderColor: colors.cardBorder,
    borderRadius: 3,
    paddingVertical: 6,
    paddingHorizontal: 18,
    shadowColor: '#000',
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 0.6,
    shadowRadius: 0,
    elevation: 3,
  },
  footerText: {
    color: colors.textMain,
    fontFamily: 'monospace',
    fontSize: 13,
    fontWeight: 'bold',
    letterSpacing: 1,
  },

  // ====== MODAL MENU ======
  modalOverlay: {
    flex: 1,
    backgroundColor: colors.overlayMedium,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuCard: {
    width: '60%',
    maxWidth: 420,
    padding: 30,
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

  // ====== MODAL VICTOIRE ======
  victoryCard: {
    width: '65%',
    maxWidth: 450,
    padding: 30,
    alignItems: 'center',
    borderColor: colors.goldText,
    borderWidth: 3,
  },
  victoryTitle: {
    color: colors.goldText,
    fontFamily: 'monospace',
    fontSize: 28,
    fontWeight: 'bold',
    letterSpacing: 3,
    textShadowColor: '#000',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 0,
  },
  victoryWinner: {
    color: colors.textMain,
    fontFamily: 'monospace',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },
  victoryScore: {
    color: colors.textActive,
    fontFamily: 'monospace',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});