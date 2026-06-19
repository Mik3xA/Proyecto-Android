import React, { useState, useEffect } from 'react';
import { Text, View, StyleSheet, Pressable } from 'react-native';

export default function ControlPresupuesto({ presupuesto, gastos, reiniciarApp }) {
  const [disponible, setDisponible] = useState(0);
  const [gastado, setGastado] = useState(0);
  const [porcentaje, setPorcentaje] = useState(0);

  useEffect(() => {
    const totalGastado = gastos.reduce((total, gasto) => total + Number(gasto.cantidad), 0);
    const totalDisponible = presupuesto - totalGastado;
    const nuevoPorcentaje = presupuesto > 0 ? ((totalGastado / presupuesto) * 100) : 0;
    const porcentajeAjustado = nuevoPorcentaje > 100 ? 100 : nuevoPorcentaje;

    setGastado(totalGastado);
    setDisponible(totalDisponible);
    setPorcentaje(porcentajeAjustado);
  }, [gastos, presupuesto]);

  return (
    <View style={styles.contenedor}>
      
      {/* Gráfica Circular Nativa hecha con Views */}
      <View style={styles.graficaContenedor}>
        <View style={styles.circuloFondo}>
          {/* Este View hace el efecto de llenado circular */}
          <View style={[styles.circuloRelleno, { borderTopWidth: porcentaje > 0 ? (porcentaje * 100 / 100) : 0 }]} />
        </View>
        <Text style={styles.porcentajeTexto}>{porcentaje.toFixed(0)}%</Text>
        <Text style={styles.gastadoTitulo}>Gastado</Text>
      </View>

      <Pressable style={styles.boton} onPress={reiniciarApp}>
        <Text style={styles.textoBoton}>REINICIAR APP</Text>
      </Pressable>

      <View style={styles.contenedorTexto}>
        <Text style={styles.valor}><Text style={styles.label}>Presupuesto: </Text>${presupuesto}</Text>
        <Text style={styles.valor}><Text style={styles.label}>Disponible: </Text>${disponible}</Text>
        <Text style={styles.valor}><Text style={styles.label}>Gastado: </Text>${gastado}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: { backgroundColor: '#FFF', marginHorizontal: 20, borderRadius: 10, paddingVertical: 40, marginTop: -30, elevation: 10, alignItems: 'center' },
  graficaContenedor: { width: 200, height: 200, justifyContent: 'center', alignItems: 'center', marginBottom: 30 },
  circuloFondo: { width: '100%', height: '100%', borderRadius: 100, backgroundColor: '#F5F5F5', borderColor: '#E2E8F0', borderWidth: 1, position: 'absolute', overflow: 'hidden' },
  circuloRelleno: { width: '100%', height: '100%', position: 'absolute', borderLeftWidth: 100, borderRightWidth: 100, borderBottomWidth: 100, borderColor: 'transparent', borderTopColor: '#3b82f6', borderTopWidth: 0, borderRadius: 100 },
  porcentajeTexto: { fontSize: 40, fontWeight: 'bold', color: '#000', marginTop: -20 },
  gastadoTitulo: { fontSize: 16, color: '#64748B', fontWeight: 'bold' },

  boton: { backgroundColor: '#DB2777', padding: 15, borderRadius: 5, width: '80%', marginBottom: 30 },
  textoBoton: { textAlign: 'center', color: '#FFF', fontWeight: 'bold', fontSize: 16 },
  contenedorTexto: { width: '100%', paddingHorizontal: 40, alignItems: 'center' },
  valor: { fontSize: 22, marginBottom: 10, color: '#333' },
  label: { fontWeight: 'bold', color: '#3b82f6' }
});