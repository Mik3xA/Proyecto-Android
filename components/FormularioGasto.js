import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Pressable, Modal, SafeAreaView, Alert } from 'react-native';
import { Picker } from '@react-native-picker/picker';

export default function FormularioGasto({ setModal, handleGasto }) {
  const [nombre, setNombre] = useState('');
  const [cantidad, setCantidad] = useState('');
  const [categoria, setCategoria] = useState('');

  const onAgregarGasto = () => {
    if (nombre === '' || cantidad === '' || categoria === '' || categoria === '--Seleccione--') {
      Alert.alert('Error', 'Todos los campos son obligatorios');
      return;
    }
    if (Number(cantidad) <= 0) {
      Alert.alert('Error', 'Cantidad invalida');
      return;
    }

    handleGasto({ nombre, cantidad, categoria });
  };

  return (
    <Modal animationType='slide'>
      <SafeAreaView style={styles.contenedor}>
        <View style={styles.headerForm}>
          <Pressable style={styles.btnCancelar} onPress={() => setModal(false)}>
            <Text style={styles.btnTexto}>CANCELAR</Text>
          </Pressable>
        </View>

        <View style={styles.formulario}>
          <Text style={styles.titulo}>Nuevo Gasto</Text>

          <View style={styles.campo}>
            <Text style={styles.label}>NOMBRE GASTO</Text>
            <TextInput style={styles.input} placeholder='Ej. Comida' value={nombre} onChangeText={setNombre} />
          </View>

          <View style={styles.campo}>
            <Text style={styles.label}>CANTIDAD GASTO</Text>
            <TextInput style={styles.input} placeholder='Ej. 300' keyboardType='numeric' value={cantidad} onChangeText={setCantidad} />
          </View>

          <View style={styles.campo}>
            <Text style={styles.label}>CATEGORIA GASTO</Text>
            <View style={styles.pickerContenedor}>
              <Picker selectedValue={categoria} onValueChange={(itemValue) => setCategoria(itemValue)}>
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

          <Pressable style={styles.submit} onPress={onAgregarGasto}>
            <Text style={styles.submitTexto}>AGREGAR GASTO</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  contenedor: { backgroundColor: '#1E40AF', flex: 1 },
  headerForm: { flexDirection: 'row', justifyContent: 'center', marginTop: 20 },
  btnCancelar: { backgroundColor: '#DB2777', padding: 15, margin: 10, borderRadius: 5, width: '80%' },
  btnTexto: { textAlign: 'center', color: '#FFF', fontWeight: 'bold', fontSize: 16 },
  formulario: { backgroundColor: '#FFF', marginHorizontal: 20, borderRadius: 10, paddingVertical: 40, paddingHorizontal: 20, marginTop: 20, elevation: 10 },
  titulo: { textAlign: 'center', fontSize: 28, color: '#64748B', marginBottom: 30 },
  campo: { marginBottom: 20 },
  label: { color: '#64748B', fontWeight: 'bold', fontSize: 16, marginBottom: 10 },
  input: { backgroundColor: '#F5F5F5', padding: 15, borderRadius: 10, fontSize: 16 },
  pickerContenedor: { backgroundColor: '#F5F5F5', borderRadius: 10 },
  submit: { backgroundColor: '#1E40AF', padding: 15, borderRadius: 5, marginTop: 20 },
  submitTexto: { textAlign: 'center', color: '#FFF', fontWeight: 'bold', textTransform: 'uppercase', fontSize: 16 }
});