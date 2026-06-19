import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
const diccionarioIconos = {
  ahorro: { icono: '💰', color: '#3b82f6' },
  comida: { icono: '🍎', color: '#DB2777' },
  casa: { icono: '🏠', color: '#10B981' },
  gastos: { icono: '💸', color: '#F59E0B' },
  ocio: { icono: '🎮', color: '#8B5CF6' },
  salud: { icono: '➕', color: '#EF4444' },
  suscripciones: { icono: '▶️', color: '#6D28D9' }
};

export default function Gasto({ gasto }) {
  const { icono, color } = diccionarioIconos[gasto.categoria] || { icono: '🏷️', color: '#64748B' };

  return (
    <View style={styles.contenedor}>
      <View style={styles.contenido}>
        <View style={[styles.iconoContainer, { backgroundColor: color }]}>
          <Text style={styles.icono}>{icono}</Text>
        </View>
        
        <View style={styles.textoContainer}>
          <Text style={styles.categoria}>{gasto.categoria.toUpperCase()}</Text>
          <Text style={styles.nombre}>{gasto.nombre}</Text>
          {/* Formateamos la fecha */}
          <Text style={styles.fecha}>Registrado el: {new Date(gasto.fecha).toLocaleDateString()}</Text>
        </View>
      </View>
      <Text style={styles.cantidad}>${gasto.cantidad}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: { backgroundColor: '#FFF', padding: 20, borderRadius: 10, marginBottom: 15, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', elevation: 5 },
  contenido: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  iconoContainer: { width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center', marginRight: 20 },
  icono: { fontSize: 26, color: '#FFF' },
  textoContainer: { flex: 1 },
  categoria: { color: '#94A3B8', fontSize: 14, fontWeight: '700', marginBottom: 5 },
  nombre: { color: '#64748B', fontSize: 20, fontWeight: '700' },
  fecha: { color: '#DB2777', fontWeight: '700', fontSize: 12 },
  cantidad: { fontSize: 20, fontWeight: '900', color: '#000' }
});