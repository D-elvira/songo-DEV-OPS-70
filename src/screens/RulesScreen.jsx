import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Modal } from 'react-native';
import { colors } from '../theme/colors';
import { rustic } from '../theme/rusticStyles';
import { audioManager } from '../logic/audioManager';

// ──────────────────────────────────────────
// Chaque section des règles est un objet simple
// ──────────────────────────────────────────
const SECTIONS = [
  {
    titre: '1. Le Songo',
    contenu:
      'Le Songo est un jeu de société traditionnel camerounais de la famille des Mancalas. ' +
      "C'est un jeu de stratégie mathématique et d'anticipation qui demande une grande concentration.",
  },
  {
    titre: '2. Le Plateau',
    contenu:
      '14 trous répartis en 2 rangées de 7. Chaque joueur contrôle la rangée de son côté. ' +
      'Au départ, on place 5 graines dans chaque trou (70 graines au total).',
  },
  {
    titre: '3. Objectif',
    contenu:
      'Capturer la majorité des graines. Le premier joueur à atteindre 36 graines gagne la partie.',
  },
  {
    titre: '4. La Semaille (un tour)',
    contenu:
      '1. Choisir un trou de son camp contenant au moins 1 graine.\n' +
      '2. Ramasser toutes les graines de ce trou.\n' +
      '3. Les distribuer une par une dans le sens inverse des aiguilles d\'une montre.\n' +
      'Règle du saut : on ne repose jamais de graine dans le trou de départ.',
  },
  {
    titre: '5. La Capture',
    contenu:
      'Si la dernière graine tombe dans un trou ADVERSE contenant maintenant 2, 3 ou 4 graines : ' +
      'on capture toutes les graines de ce trou. ' +
      'On vérifie aussi le trou précédent (effet cascade) et on continue tant que les conditions sont remplies.',
  },
  {
    titre: '6. Code d\'Honneur',
    contenu:
      '- Obligation de nourrir : si l\'adversaire a 0 graine, on doit jouer un coup qui lui en envoie.\n' +
      '- Interdiction d\'affamer : une capture qui vide totalement le camp adverse est annulée.\n' +
      '- Fin par famine : si personne ne peut nourrir l\'autre, les graines restantes sont ramassées.',
  },
];

export default function RulesScreen({ visible, onClose }) {
  return (
    <Modal visible={visible} transparent={true} animationType="fade" statusBarTranslucent={true}>
      <View style={styles.overlay}>
        <View style={[rustic.card, styles.rulesCard]}>

          {/* Titre */}
          <Text style={styles.title}>REGLES DU SONGO</Text>
          <View style={styles.separator} />

          {/* Contenu scrollable */}
          <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
            {SECTIONS.map((section, i) => (
              <View key={i} style={styles.section}>
                <Text style={styles.sectionTitle}>{section.titre}</Text>
                <Text style={styles.sectionText}>{section.contenu}</Text>
              </View>
            ))}
          </ScrollView>

          <View style={styles.separator} />

          {/* Bouton fermer */}
          <TouchableOpacity
            style={[rustic.btn, { marginBottom: 0 }]}
            onPress={() => {
              audioManager.playButtonSound();
              onClose();
            }}
            activeOpacity={0.7}>
            <Text style={rustic.btnText}>COMPRIS !</Text>
          </TouchableOpacity>

        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: colors.overlayDark,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rulesCard: {
    width: '80%',
    maxWidth: 500,
    maxHeight: '80%',
    padding: 25,
    alignItems: 'center',
  },
  title: {
    color: colors.textActive,
    fontFamily: 'monospace',
    fontSize: 20,
    fontWeight: 'bold',
    letterSpacing: 2,
    textShadowColor: '#000',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 0,
  },
  separator: {
    width: '60%',
    height: 2,
    backgroundColor: colors.cardBorder,
    marginVertical: 15,
    opacity: 0.4,
  },
  scroll: {
    width: '100%',
  },
  section: {
    marginBottom: 18,
  },
  sectionTitle: {
    color: colors.holeBorder,
    fontFamily: 'monospace',
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  sectionText: {
    color: colors.textMain,
    fontFamily: 'monospace',
    fontSize: 12,
    lineHeight: 20,
    opacity: 0.85,
  },
});
