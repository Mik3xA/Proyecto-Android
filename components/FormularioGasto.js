import React, { useState } from 'react';
import { Pressable, Text, TextInput, View, StyleSheet, Alert } from 'react-native';

export default function FormularioGasto({ handleGasto }) {
  const [nombre, setNombre] = useState('');
  const [cantidad, setCantidad] = useState('');

  const onAgregarGasto = () => {
    if (nombre === '' || cantidad === '') {
      Alert.alert('Error', 'Todos los campos son obligatorios');
      return;
    }
    if (Number(cantidad) <= 0) {
      Alert.alert('Error', 'Cantidad invalida');
      return;
    }

    const nuevoGasto = {
      id: Date.now().toString(),
      nombre,
      cantidad
    };

    handleGasto(nuevoGasto);
    setNombre('');
    setCantidad('');
  };

  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>Nuevo Gasto</Text>

      <View style={styles.campo}>
        <Text style={styles.label}>NOMBRE GASTO</Text>
        <TextInput
          style={styles.input}
          placeholder='Ej. Comida, Transporte, Ropa'
          value={nombre}
          onChangeText={setNombre}
        />
      </View>

      <View style={styles.campo}>
        <Text style={styles.label}>CANTIDAD GASTO</Text>
        <TextInput
          style={styles.input}
          placeholder='Ej. 300'
          keyboardType='numeric'
          value={cantidad}
          onChangeText={setCantidad}
        />
      </View>

      <Pressable style={styles.boton} onPress={onAgregarGasto}>
        <Text style={styles.btnTexto}>AGREGAR GASTO</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 30,
    marginTop: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.37,
    shadowRadius: 7.49,
    elevation: 12,
  },
  titulo: {
    textAlign: 'center',
    fontSize: 24,
    color: '#3b82f6',
    fontWeight: 'bold',
    marginBottom: 20
  },
  campo: {
    marginBottom: 20
  },
  label: {
    color: '#3b82f6',
    fontWeight: 'bold',
    fontSize: 12,
    marginBottom: 5,
  },
  input: {
    backgroundColor: "#F5F5F5",
    padding: 10,
    borderRadius: 10,
  },
  boton: {
    backgroundColor: "#0A1B44", 
    padding: 15,
    borderRadius: 10,
    marginTop: 10
  },
  btnTexto: {
    color: '#FFF',
    textAlign: "center",
    fontWeight: 'bold',
    textTransform: 'uppercase'
  }
});