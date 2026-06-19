import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function Header() {
  return (
    <View style={styles.headerContainer}>
      <Text style={styles.texto}>Planificador de Gastos</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    width: '100%',
    paddingVertical: 40,
    paddingTop: 60,
    justifyContent: 'center',
    alignItems: 'center',
  },
  texto: {
    fontSize: 30,
    textAlign: 'center',
    fontWeight: 'bold',
    color: '#fff',
    textTransform: 'uppercase',
  }
});