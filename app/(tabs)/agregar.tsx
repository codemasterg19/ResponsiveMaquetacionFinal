import { 
  Text, 
  StyleSheet, 
  SafeAreaView, 
  Animated, 
  View, 
  ScrollView,
  useWindowDimensions,
  Alert
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ParallaxHeader from '../../components/ParallaxHeader';
import { ScrollViewDes } from '../../components/ScrollViews';
import Card from '../../components/Card';
import { TextInput, Button, Switch, CheckboxComponent, PickerComponent, RadioButtonComponent } from '../../components/Forms';
import React, { useRef, useEffect, useState } from 'react';
import * as ScreenOrientation from 'expo-screen-orientation';

export default function ResponsiveLayoutScreen() {
  const scrollY = useRef(new Animated.Value(0)).current;

  // Hook para obtener dimensiones de pantalla en tiempo real
  const { width, height } = useWindowDimensions();

  // Detecta si está en modo horizontal
  const isLandscape = width > height;

  // Debug: Log para verificar detección
  useEffect(() => {
    console.log(`Dimensiones: ${width}x${height}, Landscape: ${isLandscape}`);
  }, [width, height, isLandscape]);

  // Desbloquear orientación al montar
  useEffect(() => {
    ScreenOrientation.unlockAsync();
  }, []);

  // Estados para componentes de formulario
  const [nombre, setNombre] = useState('');
  const [cargo, setCargo] = useState('');
  const [isEnabled, setIsEnabled] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const [selectedValue, setSelectedValue] = useState('rrhh');
  const [radioSelected, setRadioSelected] = useState('');
  
  const pickerItems = [
    { label: 'Recursos Humanos', value: 'rrhh' },
    { label: 'Tecnología', value: 'tecnologia' },
    { label: 'Ventas', value: 'ventas' },
    { label: 'Marketing', value: 'marketing' },
    { label: 'Administración', value: 'administracion' },
  ];

  const saveEmployee = async () => {
    // Validaciones
    if (!nombre.trim()) {
      Alert.alert('Error', 'El nombre es obligatorio');
      return;
    }
    if (!cargo.trim()) {
      Alert.alert('Error', 'El cargo es obligatorio');
      return;
    }
    if (!radioSelected) {
      Alert.alert('Error', 'Selecciona un género');
      return;
    }
    if (!isChecked) {
      Alert.alert('Error', 'Debes aceptar los términos y condiciones');
      return;
    }

    try {
      // Cargar empleados existentes
      const data = await AsyncStorage.getItem('employees');
      const employees = data ? JSON.parse(data) : [];

      // Crear nuevo empleado
      const newEmployee = {
        id: Date.now().toString(),
        name: nombre,
        position: cargo,
        age: '25', // Valor por defecto
        gender: radioSelected,
        area: selectedValue,
        selected: isEnabled,
        photo: null
      };

      // Agregar y guardar
      employees.push(newEmployee);
      await AsyncStorage.setItem('employees', JSON.stringify(employees));

      // Limpiar formulario
      setNombre('');
      setCargo('');
      setIsEnabled(false);
      setIsChecked(false);
      setSelectedValue('rrhh');
      setRadioSelected('');

      Alert.alert('Éxito', 'Empleado guardado correctamente');
    } catch (error) {
      console.error('Error guardando empleado:', error);
      Alert.alert('Error', 'No se pudo guardar el empleado');
    }
  };

  // Datos de ejemplo para el scroll horizontal
  const horizontalItems = [
    { id: 1, title: 'Item 1', color: '#FF6B6B', icon: '🚀' },
    { id: 2, title: 'Item 2', color: '#4ECDC4', icon: '⚡' },
    { id: 3, title: 'Item 3', color: '#45B7D1', icon: '🎯' },
    { id: 4, title: 'Item 4', color: '#FFA07A', icon: '💡' },
    { id: 5, title: 'Item 5', color: '#98D8C8', icon: '🎨' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      {/* Header con parallax adaptativo */}
      <ParallaxHeader
        scrollY={scrollY}
        backgroundImage={require('@/assets/images/beach.jpg')}
        title='Layout Responsivo'
        maxHeight={isLandscape ? 150 : 250}
        minHeight={isLandscape ? 80 : 120}
      />

      {/* ScrollView principal */}
      <ScrollViewDes 
        scrollY={scrollY}
        headerMaxHeight={isLandscape ? 150 : 250}
      >
        <View style={styles.content}>
          <Text style={styles.mainTitle}>Layout Responsivo</Text>
          <Text style={styles.subtitle}>
            {isLandscape ? 'Horizontal' : 'Vertical'} • {Math.round(width)}x{Math.round(height)}
          </Text>

          {/* Sección adaptativa: Cards + View informativa */}
          <View style={[
            styles.adaptiveSection,
            {
              flexDirection: isLandscape ? 'row' : 'column',
              gap: isLandscape ? 15 : 20,
            }
          ]}>

            {/* Contenedor de cards en portrait */}
            {!isLandscape ? (
              <View style={styles.cardsRow}>
                <Card
                  title="Card 1"
                  width="48%"
                  backgroundColor="#E3F2FD"
                  margin={5}
                >
                  <Text style={styles.cardText}>48%</Text>
                </Card>

                <Card
                  title="Card 2"
                  width="48%"
                  backgroundColor="#F3E5F5"
                  margin={5}
                >
                  <Text style={styles.cardText}>48%</Text>
                </Card>
              </View>
            ) : (
              <>
                <Card
                  title="Card 1"
                  width="20%"
                  backgroundColor="#E3F2FD"
                  margin={5}
                >
                  <Text style={styles.cardText}>20%</Text>
                </Card>

                <Card
                  title="Card 2"
                  width="20%"
                  backgroundColor="#F3E5F5"
                  margin={5}
                >
                  <Text style={styles.cardText}>20%</Text>
                </Card>
              </>
            )}

            {/* View 1: Componentes del formulario */}
            <View style={[
              styles.infoBox,
              {
                width: isLandscape ? '55%' : '100%',
                backgroundColor: isLandscape ? '#FFF3E0' : '#E8F5E9',
              }
            ]}>
              <Text style={styles.infoBoxTitle}>Formularios</Text>
              
              <TextInput 
                value={nombre}
                placeholder="Nombre del empleado"
                onChangeText={setNombre}
              />

              <TextInput 
                value={cargo}
                placeholder="Cargo"
                onChangeText={setCargo}
              />

              <PickerComponent 
                selectedValue={selectedValue}
                onValueChange={(value) => setSelectedValue(value)}
                items={pickerItems}
              />

              <RadioButtonComponent 
                options={['Masculino', 'Femenino', 'Otro']}
                onSelect={setRadioSelected}
              />

              <Switch 
                isOn={isEnabled}
                text="Activo"
                onValueChange={setIsEnabled}
              />

              <CheckboxComponent 
                isChecked={isChecked}
                label="Acepto términos y condiciones"
                onValueChange={setIsChecked}
              />

              <Button 
                text="Guardar Empleado"
                bgc="#4CAF50"
                onpress={saveEmployee}
              />
            </View>
          </View>

          {/* Scroll horizontal */}
          <View style={styles.horizontalSection}>
            <Text style={styles.sectionTitle}>Scroll Horizontal</Text>

            <ScrollView
              horizontal={true}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.horizontalScrollContent}
            >
              {horizontalItems.map((item) => (
                <Card
                  key={item.id}
                  width={200}
                  height={180}
                  backgroundColor={item.color}
                  margin={10}
                >
                  <Text style={styles.horizontalCardIcon}>{item.icon}</Text>
                  <Text style={styles.horizontalCardTitle}>{item.title}</Text>
                </Card>
              ))}
            </ScrollView>
          </View>
        </View>
      </ScrollViewDes>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    width: '100%',
    paddingHorizontal: 15,
    paddingBottom: 30,
  },
  mainTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
    color: '#2c3e50',
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 20,
    textAlign: 'center',
    color: '#7f8c8d',
    fontWeight: '600',
  },
  
  // Estilos adaptables
  adaptiveSection: {
    width: '100%',
    marginBottom: 20,
  },
  cardsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  cardText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2c3e50',
    textAlign: 'center',
    marginBottom: 5,
  },

  // View informativa
  infoBox: {
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
  },
  infoBoxTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 15,
  },

  // Scroll horizontal
  horizontalSection: {
    width: '100%',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
    textAlign: 'center',
    marginBottom: 15,
  },
  horizontalScrollContent: {
    paddingHorizontal: 5,
  },
  horizontalCardIcon: {
    fontSize: 40,
    textAlign: 'center',
    marginBottom: 10,
  },
  horizontalCardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 8,
  },
});

