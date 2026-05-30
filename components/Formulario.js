import React, { useState } from 'react';
import { Modal, SafeAreaView, ScrollView, TextInput, View, Text, Pressable, StyleSheet } from 'react-native';

const Formulario = ({ modalVisible, setModalVisible }) => {
  const [id, setId] = useState('');
  const [paciente, setPaciente] = useState('');
  const [propietario, setPropietario] = useState('');
  const [email, setEmail] = useState('');
  const [telefono, setTelefono] = useState('');
  const [fecha, setFecha] = useState('');
  const [sintomas, setSintomas] = useState('');

  return (
    <Modal visible={modalVisible} animationType="slide">
      <SafeAreaView style={styles.formulario}>
        <ScrollView>
          <Text style={styles.titulo}>Nueva Cita</Text>

          <Pressable style={styles.btnCerrar} onLongPress={() => setModalVisible(false)}>
            <Text style={styles.btnTextoNuevaCita}>X Cancelar</Text>
          </Pressable>

          <View style={styles.campo}>
            <Text style={styles.label}>Nombre del Paciente</Text>
            <TextInput
              style={styles.input}
              placeholder="Nombre Paciente"
              placeholderTextColor={'#666'}
              value={paciente}
              onChangeText={setPaciente}
            />
          </View>

          <View style={styles.campo}>
            <Text style={styles.label}>Nombre del Propietario</Text>
            <TextInput
              style={styles.input}
              placeholder="Nombre Propietario"
              placeholderTextColor={'#666'}
              value={propietario}
              onChangeText={setPropietario}
            />
          </View>

          <View style={styles.campo}>
            <Text style={styles.label}>Email del Propietario</Text>
            <TextInput
              style={styles.input}
              placeholder="Email Propietario"
              placeholderTextColor={'#666'}
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
            />
          </View>

          <View style={styles.campo}>
            <Text style={styles.label}>Teléfono del Propietario</Text>
            <TextInput
              style={styles.input}
              placeholder="Teléfono Propietario"
              placeholderTextColor={'#666'}
              keyboardType="phone-pad"
              value={telefono}
              onChangeText={setTelefono}
            />
          </View>

          <View style={styles.campo}>
            <Text style={styles.label}>Fecha Alta</Text>
            <TextInput
              style={styles.input}
              placeholder="Ej. 2026-05-29"
              placeholderTextColor={'#666'}
              value={fecha}
              onChangeText={setFecha}
            />
          </View>

          <View style={styles.campo}>
            <Text style={styles.label}>Síntomas</Text>
            <TextInput
              style={[styles.input, styles.sintomasInput]}
              placeholder="Síntomas que presenta la mascota"
              placeholderTextColor={'#666'}
              multiline={true}
              numberOfLines={4}
              value={sintomas}
              onChangeText={setSintomas}
            />
          </View>

          <Pressable style={styles.btnNuevaCita} onPress={() => setModalVisible(false)}>
            <Text style={styles.btnTextoNuevaCita}>Guardar</Text>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  campo: {
    marginTop: 10,
    marginHorizontal: 30
  },
  label: {
    color: '#FFF',
    marginBottom: 10,
    marginTop: 15,
    fontSize: 20,
    fontWeight: '600'
  },
  titulo: {
    textAlign: 'center',
    fontSize: 24,
    color: '#FFF',
    marginTop: 20,
    fontWeight: '900'
  },
  input: {
    backgroundColor: 'rgb(255,255,255)',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  sintomasInput: {
    height: 100,
    textAlignVertical: 'top'
  },
  formulario: {
    backgroundColor: '#6D28D9',
    flex: 1
  },
  btnNuevaCita: {
    backgroundColor: '#4F46E5',
    padding: 15,
    marginTop: 30,
    borderRadius: 10,
    marginHorizontal: 30,
    marginBottom: 40
  },
  btnTextoNuevaCita: {
    textAlign: 'center',
    color: '#FFF',
    fontSize: 18,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  btnCerrar: {
    backgroundColor: '#EF4444',
    padding: 10,
    borderRadius: 10,
    marginTop: 20,
    marginHorizontal: 30
  }
});

export default Formulario;