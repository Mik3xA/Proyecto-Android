import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

const Paciente = ({ item, setModalVisible, setPaciente, setModalPaciente }) => {
  return (
    <Pressable>
      <View style={styles.contenedor}>
        
        <View style={styles.contenedorTexto}>
          <Text style={styles.label}>PACIENTE: </Text>
          <Text style={styles.texto}>{item.paciente}</Text>
          <Text style={styles.propietarioLabel}>PROPIETARIO: </Text>
          <Text style={styles.propietarioTexto}>{item.propietario}</Text>
          <Text style={styles.fechaLabel}>FECHA: </Text>
          <Text style={styles.texto}>{item.fecha}</Text>
        </View>

        <View style={styles.contenedorBotones}>
          <Pressable style={[styles.btn, styles.btnEditar]}>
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
  contenedor: {
    backgroundColor: '#FFF',
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    borderBottomWidth: 1,
    borderBottomColor: '#94a3B8',
  },
  contenedorTexto: {
    marginBottom: 20
  },
  label: {
    color: '#374151',
    textTransform: 'uppercase',
    fontWeight: '700',
    marginBottom: 10,
  },
  propietarioLabel: {
    color: '#374151',
    textTransform: 'uppercase',
    fontWeight: '700',
    marginBottom: 10,
  },
  fechaLabel: {
    color: '#374151',
    textTransform: 'uppercase',
    fontWeight: '700',
    marginBottom: 10,
  },
  texto: {
    color: '#6D28D9',
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 10
  },
  propietarioTexto: {
    color: '#6D28D9',
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 10
  },
  contenedorBotones: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  btn: {
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 5,
  },
  btnEditar: {
    backgroundColor: '#F59E0B',
  },
  btnEliminar: {
    backgroundColor: '#EF4444'
  },
  btnTexto: {
    textTransform: 'uppercase',
    fontWeight: '700',
    fontSize: 12,
    color: '#FFF'
  }
});

export default Paciente;