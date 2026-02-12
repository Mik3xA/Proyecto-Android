import React, { useState } from 'react';
import { Pressable, Text, TextInput, View, StyleSheet, Alert } from 'react-native';

export default function NuevoPresupuesto() {
  const [presupuesto, setPresupuesto] = useState('');

  const handleNuevoPresupuesto = () => {
    if (Number(presupuesto) > 0) {
      console.log("es un presupuesto valido");
    } else {
      Alert.alert("Error", "Presupuesto invalido");
    }
  };

  return (
    <View style={styles.contenedor}>
      <Text style={styles.label}>Agregar Presupuesto</Text>
      <TextInput
        keyboardType='numeric'
        placeholder='Agregar presupuesto: Ej. 5000'
        placeholderTextColor='#bababa'
        value={presupuesto}
        onChangeText={setPresupuesto}
        style={styles.input}
      />
      <Pressable style={styles.boton} onPress={handleNuevoPresupuesto}>
        <Text style={styles.btnTexto}>Agregar Presupuesto</Text>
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
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.37,
    shadowRadius: 7.49,
    elevation: 12,
  },
  input: {
    backgroundColor: "#F5F5F5",
    padding: 10,
    borderRadius: 10,
    textAlign: "center",
    marginTop: 30,
  },
  boton: {
    marginTop: 30,
    backgroundColor: "#1048A4",
    padding: 10,
    borderRadius: 10,
  },
  btnTexto: {
    color: '#FFF',
    textAlign: "center",
    textTransform: 'uppercase',
    fontWeight: 'bold'
  },
  label: {
    textAlign: 'center',
    fontSize: 20,
    color: '#3b82f6',
    fontWeight: 'bold'
  }
});