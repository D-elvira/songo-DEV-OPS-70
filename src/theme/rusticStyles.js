// src/theme/rusticStyles.js
// Styles partagés "Rustique Carré" — fidèle au solidStyle / btnStyle de la version web.
// Applique le look bois sombre + bordures épaisses + ombres pixel-art.

import { StyleSheet } from 'react-native';
import { colors } from './colors';

export const rustic = StyleSheet.create({

  // --- CARTE RUSTIQUE (équivalent du "solidStyle" web) ---
  card: {
    backgroundColor: colors.cardBg,
    borderWidth: 2,
    borderColor: colors.cardBorder,
    borderRadius: 4,
    paddingVertical: 15,
    paddingHorizontal: 30,
    // Ombre "pixel-art" décalée (le boxShadow: 4px 4px 0px #000 du web)
    shadowColor: '#000000',
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 8,
  },

  // --- BOUTON RUSTIQUE (équivalent du "btnStyle" web) ---
  btn: {
    backgroundColor: colors.cardBg,
    borderWidth: 2,
    borderColor: colors.btnBorder,
    borderRadius: 4,
    paddingVertical: 15,
    paddingHorizontal: 40,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
    // Ombre pixel-art
    shadowColor: '#000000',
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 6,
  },

  btnText: {
    color: colors.textMain,
    fontFamily: 'monospace',
    fontSize: 18,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },

  // --- VARIANTES DE BOUTON ---
  btnSuccess: {
    backgroundColor: colors.successBg,
    borderColor: colors.successBorder,
  },

  btnDanger: {
    backgroundColor: colors.dangerBg,
    borderColor: colors.dangerBorder,
  },

  btnInfo: {
    backgroundColor: colors.infoBg,
    borderColor: colors.infoBorder,
  },

  // --- CARTE VARIANTES ---
  cardDanger: {
    borderColor: colors.dangerBorder,
  },

  cardGold: {
    borderColor: colors.goldText,
  },

  // --- TEXTES RUSTIQUES ---
  title: {
    color: colors.textActive,
    fontFamily: 'monospace',
    fontSize: 50,
    fontWeight: '900',
    textShadowColor: '#000000',
    textShadowOffset: { width: 4, height: 4 },
    textShadowRadius: 0,
    textAlign: 'center',
  },

  subtitle: {
    color: colors.textMain,
    fontFamily: 'monospace',
    fontSize: 16,
    textAlign: 'center',
  },

  bodyText: {
    color: colors.textMain,
    fontFamily: 'monospace',
    fontSize: 14,
    lineHeight: 22,
  },

  // --- OVERLAY PLEIN ÉCRAN ---
  overlay: {
    flex: 1,
    backgroundColor: colors.overlayDark,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
