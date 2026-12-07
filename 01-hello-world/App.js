import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.tela}>
      <Text style={styles.ola}>Hello, World!</Text>
      <Text style={styles.legenda}>Rodando direto no meu Moto G22!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: '#0f172a',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ola: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#38bdf8',
  },
  legenda: {
    fontSize: 16,
    color: '#cbd5e1',
    marginTop: 8,
  },
});