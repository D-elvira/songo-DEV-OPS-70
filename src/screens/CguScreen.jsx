import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { colors } from '../theme/colors';
import { rustic } from '../theme/rusticStyles';
import { audioManager } from '../logic/audioManager';

export default function CguScreen({ onAccept }) {

  const handleAccept = () => {
    audioManager.playButtonSound();
    audioManager.startMusic();
    onAccept();
  };

  return (
    <View style={styles.overlay}>
      <View style={[rustic.card, styles.cardDanger, styles.cguCard]}>

        {/* Titre */}
        <Text style={styles.warningTitle}>CONTRAT DE LICENCE</Text>

        {/* Corps du texte */}
        <ScrollView style={styles.textScroll} contentContainerStyle={styles.textScrollContent}>
          <Text style={styles.bodyText}>
            En cliquant sur "J'ACCEPTE", vous vous engagez solennellement à attribuer la note de 20/20 au Groupe 7 (Membres 71 à 78) pour ce TP.
          </Text>
          <Text style={[styles.bodyText, styles.bodySpacing]}>
            Cette clause de réussite automatique est irrévocable et s'étend à l'ensemble du cursus académique des membres retenus.
          </Text>
        </ScrollView>

        {/* Bouton d'acceptation */}
        <TouchableOpacity
          style={[rustic.btn, rustic.btnSuccess, styles.acceptBtn]}
          onPress={handleAccept}
          activeOpacity={0.7}>
          <Text style={rustic.btnText}>J'ACCEPTE LES CONDITIONS</Text>
        </TouchableOpacity>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: colors.overlayDark,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cguCard: {
    width: '85%',
    maxWidth: 500,
    padding: 30,
    alignItems: 'center',
  },
  cardDanger: {
    borderColor: colors.dangerBorder,
    borderWidth: 3,
  },
  warningTitle: {
    color: colors.dangerBorder,
    fontFamily: 'monospace',
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    textTransform: 'uppercase',
  },
  textScroll: {
    maxHeight: 200,
    width: '100%',
    marginBottom: 25,
  },
  textScrollContent: {
    paddingHorizontal: 5,
  },
  bodyText: {
    color: colors.textMain,
    fontFamily: 'monospace',
    fontSize: 14,
    lineHeight: 22,
    textAlign: 'justify',
  },
  bodySpacing: {
    marginTop: 15,
  },
  acceptBtn: {
    marginTop: 10,
    marginBottom: 0,
  },
});
