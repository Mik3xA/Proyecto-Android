import React, { useState, useRef } from 'react';
import { Modal, SafeAreaView, ScrollView, TextInput, View, Text, Pressable, StyleSheet, Alert } from 'react-native';
import { DatePicker } from '@s77rt/react-native-date-picker';

const Formulario = ({ modalVisible, cerrarModal, pacientes, setPacientes }) => {
  const [id, setId] = useState('');
  const [paciente, setPaciente] = useState('');
  const [propietario, setPropietario] = useState('');
  const [email, setEmail] = useState('');
  const [telefono, setTelefono] = useState('');
  const [fecha, setFecha] = useState(null); 
  const [sintomas, setSintomas] = useState('');
  
  const datePickerRef = useRef(null);

  const limpiarYcerrar = () => {
    setId('');
    setPaciente('');
    setPropietario('');
    setEmail('');
    setTelefono('');
    setFecha(null); 
    setSintomas('');
    cerrarModal();
  };

  const handlerCita = () => {
    if ([paciente, propietario, email, telefono, sintomas].includes('') || !fecha) {
      Alert.alert(
        'Error', 
        'Todos los campos son obligatorios'
      );
      return;
    }

    const nuevoPaciente = {
      paciente,
      propietario,
      email,
      telefono,
      fecha: fecha.toLocaleDateString(),
      sintomas
    };

    nuevoPaciente.id = Date.now().toString();

    setPacientes([...pacientes, nuevoPaciente]);
    
    limpiarYcerrar();
  };

  return (
    <Modal visible={modalVisible} animationType="slide">
      <SafeAreaView style={styles.formulario}>
        <ScrollView>
          <Text style={styles.titulo}>Nueva Cita</Text>

          <Pressable style={styles.btnCancelar} onPress={limpiarYcerrar}>
            <Text style={styles.btnCancelarTexto}>X CANCELAR</Text>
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
            <Text style={styles.label}>Propietario</Text>
            <TextInput
              style={styles.input}
              placeholder="Nombre Dueño"
              placeholderTextColor={'#666'}
              value={propietario}
              onChangeText={setPropietario}
            />
          </View>

          <View style={styles.campo}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              placeholder="Correo@correo.com"
              placeholderTextColor={'#666'}
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
            />
          </View>

          <View style={styles.campo}>
            <Text style={styles.label}>Teléfono</Text>
            <TextInput
              style={styles.input}
              placeholder="Teléfono"
              placeholderTextColor={'#666'}
              keyboardType="phone-pad"
              value={telefono}
              onChangeText={setTelefono}
            />
          </View>

          <View style={styles.campo}>
            <Text style={styles.label}>Fecha</Text>
            <Pressable
              style={styles.inputPicker}
              onPress={() => datePickerRef.current?.showPicker()}
            >
              <Text
                style={[
                  styles.inputText,
                  !fecha && styles.placeholderText,
                ]}
              >
                {fecha
                  ? fecha.toLocaleString([], {
                      day: "2-digit",
                      month: "2-digit",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })
                  : "Selecciona Fecha y Hora..."}
              </Text>
              <Text style={styles.iconoCalendario}>📅</Text>
            </Pressable>
            <DatePicker
              ref={datePickerRef}
              type="date"
              value={fecha || new Date()} 
              onChange={setFecha}
            />
          </View>

          <View style={styles.campo}>
            <Text style={styles.label}>Comentarios</Text>
            <TextInput
              style={[styles.input, styles.sintomasInput]}
              placeholder="Comentarios para el doctor"
              placeholderTextColor={'#666'}
              multiline={true}
              numberOfLines={4}
              value={sintomas}
              onChangeText={setSintomas}
            />
          </View>

          <Pressable style={styles.btnNuevaCita} onPress={handlerCita}>
            <Text style={styles.btnNuevaCitaTexto}>Guardar Cita</Text>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  titulo: {
    fontSize: 30,
    fontWeight: "600",
    textAlign: "center",
    marginTop: 30,
    color: "#FFF",
  },
  campo: {
    marginTop: 10,
    marginHorizontal: 30,
  },
  label: {
    color: "#FFF",
    marginBottom: 10,
    marginTop: 15,
    fontSize: 20,
    fontWeight: "600",
  },
  input: {
    backgroundColor: "#FFF",
    padding: 15,
    borderRadius: 10,
    fontSize: 16,
    color: '#000'
  },
  inputPicker: {
    backgroundColor: "#FFF",
    padding: 15,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  inputText: {
    fontSize: 16,
    color: '#000'
  },
  placeholderText: {
    color: '#666'
  },
  iconoCalendario: {
    fontSize: 16
  },
  sintomasInput: {
    height: 100,
    textAlignVertical: 'top'
  },
  formulario: {
    backgroundColor: "#6D28D9",
    flex: 1,
  },
  btnCancelar: {
    marginVertical: 20,
    marginHorizontal: 30,
    padding: 10,
  },
  btnCancelarTexto: {
    color: "#FFF",
    textAlign: "center",
    fontWeight: "900",
    fontSize: 16,
  },
  btnNuevaCita: {
    marginVertical: 40,
    backgroundColor: "#F59E0B",
    paddingVertical: 15,
    marginHorizontal: 30,
    borderRadius: 10,
  },
  btnNuevaCitaTexto: {
    color: "#5827A4",
    textAlign: "center",
    fontWeight: "900",
    fontSize: 16,
    textTransform: "uppercase",
  }
});

export default Formulario;