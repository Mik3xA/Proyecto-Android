import React from 'react';
import { View, Text, Pressable, StyleSheet, Platform } from 'react-native';

const Paciente = ({ item, setModalVisible, setPaciente, setModalPaciente }) => {
  return (
    <Pressable
      onLongPress={() => {
        setPaciente(item);
        setModalPaciente(true);
      }}
      delayLongPress={Platform.OS === 'web' ? 500 : 3000}
    >
      <View style={styles.contenedor}>
        <Text style={styles.label}>PACIENTE:</Text>
        <Text style={styles.texto}>{item.paciente}</Text>
        <Text style={styles.fecha}>{item.fecha}</Text>

        <View style={styles.contenedorBotones}>
          <Pressable 
            style={[styles.btn, styles.btnEditar]}
            onLongPress={() => {
                setPaciente(item);
                setModalVisible(true);
            }}
            delayLongPress={Platform.OS === 'web' ? 500 : 3000}
          >
            <Text style={styles.btnTexto}>EDITAR</Text>
          </Pressable>

          <Pressable style={[styles.btn, styles.btnEliminar]}>
            <Text style={styles.btnTexto}>ELIMINAR</Text>
          </Pressable>
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  contenedor: { backgroundColor: '#FFF', padding: 20, borderBottomWidth: 1, borderBottomColor: '#94a3B8' },
  label: { color: '#374151', textTransform: 'uppercase', fontWeight: '700', marginBottom: 5 },
  texto: { color: '#6D28D9', fontSize: 24, fontWeight: '700', marginBottom: 5 },
  fecha: { color: '#374151', marginBottom: 20 },
  contenedorBotones: { flexDirection: 'row', justifyContent: 'space-between' },
  btn: { paddingVertical: 10, paddingHorizontal: 20, borderRadius: 5 },
  btnEditar: { backgroundColor: '#F59E0B' },
  btnEliminar: { backgroundColor: '#EF4444' },
  btnTexto: { textTransform: 'uppercase', fontWeight: '700', fontSize: 12, color: '#FFF' }
});

export default Paciente;