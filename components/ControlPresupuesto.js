import React, { useState, useEffect } from 'react';
import { Text, View, StyleSheet } from 'react-native';

export default function ControlPresupuesto({ presupuesto, gastos }) {
  const [disponible, setDisponible] = useState(0);
  const [gastado, setGastado] = useState(0);

  useEffect(() => {
    const totalGastado = gastos.reduce((total, gasto) => total + Number(gasto.cantidad), 0);
    const totalDisponible = Number(presupuesto) - totalGastado;

    setGastado(totalGastado);
    setDisponible(totalDisponible);
  }, [gastos, presupuesto]);

  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>Progreso de Gastos (Proximamente)</Text>

      <Text style={styles.texto}>
        <Text style={styles.label}>Presupuesto: </Text>
        ${presupuesto}
      </Text>
      <Text style={styles.texto}>
        <Text style={styles.label}>Disponible: </Text>
        ${disponible}
      </Text>
      <Text style={styles.texto}>
        <Text style={styles.label}>Gastado: </Text>
        ${gastado}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.37,
    shadowRadius: 7.49,
    elevation: 12,
    alignItems: 'center'
  },
  titulo: {
    color: '#666',
    fontWeight: 'bold',
    marginBottom: 20,
    fontSize: 14
  },
  texto: {
    fontSize: 20,
    color: '#333',
    marginBottom: 10
  },
  label: {
    fontWeight: 'bold',
    color: '#3b82f6'
  }
});