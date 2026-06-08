import React, { useState, useRef, useEffect } from 'react';
import { Modal, SafeAreaView, ScrollView, TextInput, View, Text, Pressable, StyleSheet, Alert, Platform } from 'react-native';
import { DatePicker } from '@s77rt/react-native-date-picker';

const Formulario = ({ modalVisible, cerrarModal, pacientes, setPacientes, paciente: pacienteObj }) => {
  const [id, setId] = useState('');
  const [paciente, setPaciente] = useState('');
  const [propietario, setPropietario] = useState('');
  const [email, setEmail] = useState('');
  const [telefono, setTelefono] = useState('');
  const [fecha, setFecha] = useState(new Date()); 
  const [sintomas, setSintomas] = useState('');
  
  const datePickerRef = useRef(null);

  useEffect(() => {
    if (pacienteObj.id) {
        setId(pacienteObj.id);
        setPaciente(pacienteObj.paciente);
        setPropietario(pacienteObj.propietario);
        setEmail(pacienteObj.email);
        setTelefono(pacienteObj.telefono);
        setSintomas(pacienteObj.sintomas);
        setFecha(new Date()); 
    }
  }, [pacienteObj]);

  const limpiarYcerrar = () => {
    setId('');
    setPaciente('');
    setPropietario('');
    setEmail('');
    setTelefono('');
    setFecha(new Date()); 
    setSintomas('');
    cerrarModal();
  };

  const handlerCita = () => {
    if ([paciente, propietario, email, telefono, sintomas].includes('') || !fecha) {
      if (Platform.OS === 'web') {
        window.alert('Error: Todos los campos son obligatorios');
      } else {
        Alert.alert('Error', 'Todos los campos son obligatorios');
      }
      return;
    }

    const opcionesFecha = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const nuevoPaciente = {
      paciente,
      propietario,
      email,
      telefono,
      fecha: fecha.toLocaleDateString('es-ES', opcionesFecha),
      sintomas
    };

    if (id) {
        nuevoPaciente.id = id;
        const pacientesActualizados = pacientes.map(pacienteState => 
            pacienteState.id === id ? nuevoPaciente : pacienteState
        );
        setPacientes(pacientesActualizados);
    } else {
        nuevoPaciente.id = Date.now().toString();
        setPacientes([...pacientes, nuevoPaciente]);
    }
    
    limpiarYcerrar();
  };

  return (
    <Modal visible={modalVisible} animationType="slide">
      <SafeAreaView style={styles.formulario}>
        <ScrollView>
          <Text style={styles.titulo}>{id ? 'Editar' : 'Nueva'} <Text style={styles.tituloBold}>Cita</Text></Text>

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
            <Text style={styles.label}>Nombre Propietario</Text>
            <TextInput
              style={styles.input}
              placeholder="Nombre Propietario"
              placeholderTextColor={'#666'}
              value={propietario}
              onChangeText={setPropietario}
            />
          </View>

          <View style={styles.campo}>
            <Text style={styles.label}>Email Propietario</Text>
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
            <Text style={styles.label}>Teléfono Propietario</Text>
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
            <Pressable
              style={styles.inputPicker}
              onPress={() => datePickerRef.current?.showPicker()}
            >
              <Text style={styles.inputText}>
                {fecha.toLocaleString([], {
                  day: "2-digit", month: "2-digit", year: "numeric"
                })}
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
            <Text style={styles.label}>Síntomas</Text>
            <TextInput
              style={[styles.input, styles.sintomasInput]}
              placeholder="Síntomas del paciente"
              placeholderTextColor={'#666'}
              multiline={true}
              numberOfLines={4}
              value={sintomas}
              onChangeText={setSintomas}
            />
          </View>

          <Pressable style={styles.btnNuevaCita} onPress={handlerCita}>
            <Text style={styles.btnNuevaCitaTexto}>{id ? 'Editar Paciente' : 'Agregar Paciente'}</Text>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  titulo: { fontSize: 30, fontWeight: "600", textAlign: "center", marginTop: 30, color: "#FFF" },
  tituloBold: { fontWeight: "900" },
  campo: { marginTop: 10, marginHorizontal: 30 },
  label: { color: "#FFF", marginBottom: 10, marginTop: 15, fontSize: 20, fontWeight: "600" },
  input: { backgroundColor: "#FFF", padding: 15, borderRadius: 10, fontSize: 16, color: '#000' },
  inputPicker: { backgroundColor: "#FFF", padding: 15, borderRadius: 10, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  inputText: { fontSize: 16, color: '#000' },
  iconoCalendario: { fontSize: 16 },
  sintomasInput: { height: 100, textAlignVertical: 'top' },
  formulario: { backgroundColor: "#6D28D9", flex: 1 },
  btnCancelar: { marginVertical: 20, marginHorizontal: 30, padding: 10 },
  btnCancelarTexto: { color: "#FFF", textAlign: "center", fontWeight: "900", fontSize: 16 },
  btnNuevaCita: { marginVertical: 40, backgroundColor: "#F59E0B", paddingVertical: 15, marginHorizontal: 30, borderRadius: 10 },
  btnNuevaCitaTexto: { color: "#5827A4", textAlign: "center", fontWeight: "900", fontSize: 16, textTransform: "uppercase" }
});

export default Formulario;