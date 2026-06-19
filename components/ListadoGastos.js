import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import Gasto from './Gasto';

export default function ListadoGastos({ gastos, filtro }) {
  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>Gastos</Text>
      
      {gastos.length === 0 ? (
        <Text style={styles.noGastos}>
          {filtro ? 'No hay gastos en esta categoria' : 'No Hay Gastos Registrados'}
        </Text>
      ) : (
        gastos.map(gasto => (
          <Gasto key={gasto.id} gasto={gasto} />
        ))
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: { paddingHorizontal: 20, marginTop: 10, marginBottom: 100 },
  titulo: { color: '#64748B', fontSize: 30, textAlign: 'center', fontWeight: '700', marginTop: 10, marginBottom: 20 },
  noGastos: { textAlign: 'center', fontSize: 18, marginTop: 20, color: '#94A3B8', fontWeight: 'bold' }
});