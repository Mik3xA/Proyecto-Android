import React, { useState } from 'react';
import { Pressable, Text, TextInput, View, StyleSheet } from 'react-native';

export default function NuevoPresupuesto({ handlePresupuesto }) {
  const [cantidad, setCantidad] = useState('');

  return (
    <View style={styles.contenedor}>
      <Text style={styles.label}>Definir Presupuesto</Text>
      <TextInput
        keyboardType='numeric'
        placeholder='Ej. 5000'
        placeholderTextColor='#bababa'
        value={cantidad}
        onChangeText={setCantidad}
        style={styles.input}
      />
      <Pressable style={styles.boton} onPress={() => handlePresupuesto(cantidad)}>
        <Text style={styles.btnTexto}>AGREGAR PRESUPUESTO</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 40,
    marginHorizontal: 20,
    marginTop: -30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.37,
    shadowRadius: 7.49,
    elevation: 12,
  },
  label: {
    textAlign: 'center',
    fontSize: 24,
    color: '#3b82f6',
    marginBottom: 20,
  },
  input: {
    backgroundColor: "#F5F5F5",
    padding: 15,
    borderRadius: 10,
    textAlign: "center",
    fontSize: 20
  },
  boton: {
    marginTop: 30,
    backgroundColor: "#1E40AF",
    padding: 15,
    borderRadius: 10,
  },
  btnTexto: {
    color: '#FFF',
    textAlign: "center",
    fontWeight: 'bold',
    textTransform: 'uppercase',
    fontSize: 16
  }
});