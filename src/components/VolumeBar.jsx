import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors } from '../theme/colors';

export default function VolumeBar({ label, value, onChange }) {
  const STEPS = 10;
  const filled = Math.round(value * STEPS);

  return (
    <View style={volStyles.container}>
      <Text style={volStyles.label}>{label}</Text>
      <View style={volStyles.barRow}>
        {Array.from({ length: STEPS }).map((_, i) => (
          <TouchableOpacity
            key={i}
            style={[
              volStyles.segment,
              i < filled ? volStyles.segmentFilled : volStyles.segmentEmpty,
            ]}
            onPress={() => onChange((i + 1) / STEPS)}
            activeOpacity={0.6}
          />
        ))}
        <Text style={volStyles.percent}>{Math.round(value * 100)}%</Text>
      </View>
    </View>
  );
}

const volStyles = StyleSheet.create({
  container: { width: '100%', marginBottom: 20 },
  label: {
    color: colors.textMain,
    fontFamily: 'monospace',
    fontSize: 11,
    fontWeight: 'bold',
    marginBottom: 8,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  barRow: { flexDirection: 'row', alignItems: 'center' },
  segment: {
    width: 22, height: 18,
    marginRight: 3,
    borderWidth: 1,
    borderRadius: 2,
  },
  segmentFilled: {
    backgroundColor: colors.btnBorder,
    borderColor: colors.holeBorder,
  },
  segmentEmpty: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderColor: 'rgba(255,255,255,0.15)',
  },
  percent: {
    color: colors.textInactive,
    fontFamily: 'monospace',
    fontSize: 11,
    marginLeft: 8,
  },
});
