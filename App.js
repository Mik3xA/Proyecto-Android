import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { StyleSheet, View, SafeAreaView, ScrollView, Alert } from 'react-native';
import Header from './components/Header';
import NuevoPresupuesto from './components/NuevoPresupuesto';
import ControlPresupuesto from './components/ControlPresupuesto';
import FormularioGasto from './components/FormularioGasto';

export default function App() {
  const [presupuesto, setPresupuesto] = useState('');
  const [isValidPresupuesto, setIsValidPresupuesto] = useState(false);
  const [gastos, setGastos] = useState([]);

  const handlePresupuesto = () => {
    if (Number(presupuesto) > 0) {
      setIsValidPresupuesto(true);
    } else {
      Alert.alert('Error', 'Presupuesto invalido');
    }
  };

  const handleGasto = (gasto) => {
    setGastos([...gastos, gasto]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Header />
      </View>

      <ScrollView style={styles.contenido}>
        {isValidPresupuesto ? (
          <View>
            <ControlPresupuesto 
              presupuesto={presupuesto} 
              gastos={gastos} 
            />
            <FormularioGasto 
              handleGasto={handleGasto} 
            />
          </View>
        ) : (
          <NuevoPresupuesto 
            presupuesto={presupuesto}
            setPresupuesto={setPresupuesto}
            handlePresupuesto={handlePresupuesto}
          />
        )}
      </ScrollView>
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    backgroundColor: "#3b82f6",
    paddingBottom: 40,
  },
  contenido: {
    flex: 1,
    paddingHorizontal: 20,
    marginTop: -30, 
  }
});