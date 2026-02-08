import {Text, StyleSheet, SafeAreaView, Animated, View, Image, TouchableOpacity, Alert} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ParallaxHeader from '../../components/ParallaxHeader';
import { ScrollViewDes } from '../../components/ScrollViews'; 
import Card from '../../components/Card';
import React, {useRef, useState, useEffect} from 'react';
import { useFocusEffect } from '@react-navigation/native';

interface Employee {
    id: string;
    name: string;
    position: string;
    age: string;
    gender: string;
    area: string;
    selected: boolean;
    photo: string | null;
}

export default function HomeScreen() {
  const scrollY = useRef(new Animated.Value(0)).current;
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);

  const loadEmployees = async () => {
    try {
      const data = await AsyncStorage.getItem('employees');
      if (data) {
        const parsedEmployees = JSON.parse(data);
        setEmployees(parsedEmployees);
      } else {
        setEmployees([]);
      }
    } catch (error) {
      console.error('Error cargando empleados:', error);
      Alert.alert('Error', 'No se pudieron cargar los empleados');
    } finally {
      setLoading(false);
    }
  };

  // Cargar al montar el componente
  useEffect(() => {
    loadEmployees();
  }, []);

  // Recargar cuando la pantalla recibe foco (cuando navegas de vuelta desde agregar)
  useFocusEffect(
    React.useCallback(() => {
      loadEmployees();
    }, [])
  );

  const deleteEmployee = async (id: string) => {
    Alert.alert(
      'Confirmar eliminación',
      '¿Estás seguro de eliminar este empleado?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: async () => {
            try {
              const updatedEmployees = employees.filter(emp => emp.id !== id);
              await AsyncStorage.setItem('employees', JSON.stringify(updatedEmployees));
              setEmployees(updatedEmployees);
              Alert.alert('Éxito', 'Empleado eliminado');
            } catch (error) {
              Alert.alert('Error', 'No se pudo eliminar el empleado');
            }
          }
        }
      ]
    );
  };

  const getGenderLabel = (gender: string) => {
    return gender; // Ya viene en formato legible desde el RadioButton
  };

  const getAreaLabel = (area: string) => {
    const labels: { [key: string]: string } = {
      'rrhh': 'Recursos Humanos',
      'tecnologia': 'Tecnología',
      'ventas': 'Ventas',
      'marketing': 'Marketing',
      'administracion': 'Administración'
    };
    return labels[area] || area;
  };

  return (
    <SafeAreaView style={styles.container}>
      <ParallaxHeader scrollY={scrollY} backgroundImage={require('@/assets/images/beach.jpg')} title='Lista de empleados' />
      <ScrollViewDes scrollY={scrollY} >
          <View style={styles.content}>
            <Text style={styles.title}>Lista de Empleados</Text>
            <Text style={styles.subtitle}>Total: {employees.length} empleado{employees.length !== 1 ? 's' : ''}</Text>

            {loading ? (
              <Text style={styles.emptyText}>Cargando...</Text>
            ) : employees.length === 0 ? (
              <View style={styles.emptyCard}>
                <Text style={styles.emptyText}>No hay empleados registrados</Text>
                <Text style={styles.emptySubtext}>Agrega uno desde la pestaña "Alta de Empleados"</Text>
              </View>
            ) : (
              employees.map((employee) => (
                <View key={employee.id} style={styles.employeeRow}>
                  {employee.photo && (
                    <Image 
                      source={{ uri: employee.photo }} 
                      style={styles.photo}
                    />
                  )}
                  
                  <View style={styles.infoContainer}>
                    <View style={styles.nameSection}>
                      <Text style={styles.name}>{employee.name}</Text>
                      <Text style={styles.position}>{employee.position}</Text>
                    </View>
                    
                    <View style={styles.detailsGrid}>
                      <View style={styles.detailItem}>
                        <Text style={styles.detailLabel}>Edad:</Text>
                        <Text style={styles.detailValue}>{employee.age}</Text>
                      </View>
                      
                      <View style={styles.detailItem}>
                        <Text style={styles.detailLabel}>Género:</Text>
                        <Text style={styles.detailValue}>{getGenderLabel(employee.gender)}</Text>
                      </View>
                      
                      <View style={styles.detailItem}>
                        <Text style={styles.detailLabel}>Área:</Text>
                        <Text style={styles.detailValue}>{getAreaLabel(employee.area)}</Text>
                      </View>
                      
                      <View style={styles.detailItem}>
                        <Text style={[styles.badge, employee.selected ? styles.activeBadge : styles.inactiveBadge]}>
                          {employee.selected ? 'Activo' : 'Inactivo'}
                        </Text>
                      </View>
                    </View>
                  </View>

                  <TouchableOpacity 
                    style={styles.deleteButton}
                    onPress={() => deleteEmployee(employee.id)}
                  >
                    <Text style={styles.deleteButtonText}>🗑️</Text>
                  </TouchableOpacity>
                </View>
              ))
            )}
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
  title: {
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
  },
  employeeRow: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  photo: {
    width: 70,
    height: 70,
    borderRadius: 35,
    marginRight: 15,
    borderWidth: 2,
    borderColor: '#3498db',
  },
  infoContainer: {
    flex: 1,
    marginRight: 10,
  },
  nameSection: {
    marginBottom: 8,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  position: {
    fontSize: 14,
    color: '#3498db',
    fontStyle: 'italic',
  },
  detailsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  detailLabel: {
    fontSize: 12,
    color: '# 7f8c8d',
    fontWeight: '600',
    marginRight: 4,
  },
  detailValue: {
    fontSize: 12,
    color: '#2c3e50',
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    fontSize: 11,
    fontWeight: 'bold',
  },
  activeBadge: {
    backgroundColor: '#d4edda',
    color: '#155724',
  },
  inactiveBadge: {
    backgroundColor: '#f8d7da',
    color: '#721c24',
  },
  deleteButton: {
    backgroundColor: '#e74c3c',
    width: 45,
    height: 45,
    borderRadius: 22.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  deleteButtonText: {
    fontSize: 20,
  },
  emptyCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 30,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  emptyText: {
    fontSize: 18,
    color: '#7f8c8d',
    textAlign: 'center',
  },
  emptySubtext: {
    fontSize: 14,
    color: '#95a5a6',
    textAlign: 'center',
    marginTop: 10,
  },
});
