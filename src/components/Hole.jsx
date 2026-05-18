// ============================================================
// src/components/Hole.jsx
// COMPOSANT TROU — Un trou du plateau de Songo.
//
// Affiche un trou circulaire en bois creusé avec :
// - Un effet d'ombre intérieure (profondeur)
// - Des graines vertes disposées à l'intérieur
// - Un badge numérique rouge quand count > 0
// - Un état grisé quand le trou n'est pas jouable
// ============================================================

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';


// ──────────────────────────────────────────
// Sous-composant : Une graine individuelle
// ──────────────────────────────────────────
// Chaque graine a une taille et position légèrement aléatoire
// pour un rendu plus naturel (pas une grille parfaite).
function Graine({ index }) {
  // Petite variation de taille pour le réalisme
  const taille = 8 + (index % 3);
  return (
    <View
      style={[
        styles.seed,
        {
          width: taille,
          height: taille,
          borderRadius: taille / 2,
        },
      ]}
    />
  );
}


// ──────────────────────────────────────────
// Sous-composant : Le badge numérique
// ──────────────────────────────────────────
// Petit badge rouge en haut à droite du trou, affichant le
// nombre exact de graines. Visible uniquement si count > 0.
function Badge({ count }) {
  if (count <= 0) return null;
  return (
    <View style={styles.badge}>
      <Text style={styles.badgeText}>{count}</Text>
    </View>
  );
}


// ──────────────────────────────────────────
// Composant principal : Le Trou
// ──────────────────────────────────────────
// Props :
//   count    → Nombre de graines dans ce trou
//   index    → Position du trou sur le plateau (0-13)
//   isMyCamp → true si c'est le camp du joueur actif
//   onPress  → Callback quand le joueur clique
export default function Hole({ count, index, isMyCamp, onPress }) {
  // On limite l'affichage visuel à 12 graines pour ne pas surcharger
  const grainesVisuelles = Math.min(count, 12);
  const isDisabled = !isMyCamp || count === 0;

  return (
    <TouchableOpacity
      style={[styles.holeOuter, isDisabled && styles.disabledHole]}
      onPress={() => onPress(index)}
      disabled={isDisabled}
      activeOpacity={0.7}
    >
      {/* Anneau extérieur (bord du trou en bois) */}
      <View style={styles.holeInner}>
        {/* Fond sombre (profondeur du trou) */}
        <View style={styles.holeDepth}>
          {/* Graines disposées à l'intérieur */}
          <View style={styles.seedsContainer}>
            {Array.from({ length: grainesVisuelles }).map((_, i) => (
              <Graine key={i} index={i} />
            ))}
          </View>
        </View>
      </View>

      {/* Badge compteur */}
      <Badge count={count} />
    </TouchableOpacity>
  );
}


const styles = StyleSheet.create({
  // Conteneur cliquable — l'anneau extérieur en bois
  holeOuter: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.board,
    borderWidth: 2.5,
    borderColor: colors.cardBorder,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 2, height: 3 },
    shadowOpacity: 0.7,
    shadowRadius: 0,
    elevation: 5,
  },

  // Anneau intérieur — transition vers le creux
  holeInner: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: colors.boardDark,
    borderWidth: 1.5,
    borderColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Le fond du trou (le plus sombre)
  holeDepth: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.hole,
    justifyContent: 'center',
    alignItems: 'center',
    borderTopWidth: 2,
    borderTopColor: 'rgba(0,0,0,0.5)',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.05)',
  },

  // Conteneur des graines à l'intérieur du trou
  seedsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    width: '85%',
    height: '85%',
  },

  // Une graine individuelle
  seed: {
    backgroundColor: colors.seed,       // Vert
    margin: 1,
    // Léger reflet sur chaque graine
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.3)',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.3)',
  },

  // Trou grisé (pas jouable)
  disabledHole: {
    opacity: 0.5,
  },

  // Badge numérique rouge
  badge: {
    position: 'absolute',
    top: -8,
    right: -6,
    backgroundColor: colors.badgeBg,
    borderRadius: 11,
    minWidth: 22,
    height: 22,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#fff',
    // Ombre pixel-art
    shadowColor: '#000',
    shadowOffset: { width: 1, height: 1 },
    shadowOpacity: 0.8,
    shadowRadius: 0,
    elevation: 3,
  },
  badgeText: {
    color: '#fff',
    fontFamily: 'monospace',
    fontSize: 11,
    fontWeight: 'bold',
  },
});