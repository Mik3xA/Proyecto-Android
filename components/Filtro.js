import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';

export default function Filtro({ filtro, setFiltro }) {
  return (
    <View style={styles.contenedor}>
      <Text style={styles.label}>Filtrar Gastos</Text>  
      <View style={styles.pickerNativo}>
        <Picker
          selectedValue={filtro}
          onValueChange={(valor) => setFiltro(valor)}
          mode="dialog"
        >
          <Picker.Item label="-- Seleccione --" value="" />
          <Picker.Item label="Ahorro" value="ahorro" />
          <Picker.Item label="Comida" value="comida" />
          <Picker.Item label="Casa" value="casa" />
          <Picker.Item label="Gastos Varios" value="gastos" />
          <Picker.Item label="Ocio" value="ocio" />
          <Picker.Item label="Salud" value="salud" />
          <Picker.Item label="Suscripciones" value="suscripciones" />
        </Picker>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    padding: 20,
    marginHorizontal: 20,
    borderRadius: 10,
    alignItems: 'center', 
  },
  label: {
    fontSize: 22,
    fontWeight: '900',
    color: '#64748B',
    marginBottom: 5, 
  },
  pickerNativo: {
    width: '100%',
    backgroundColor: 'transparent',
    borderBottomWidth: 2, 
    borderBottomColor: '#64748B',
  }
});