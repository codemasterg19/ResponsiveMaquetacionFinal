import { StyleSheet, Text, View, TextInput as TI, TouchableOpacity, Switch as RNSwitch } from 'react-native'
import { Picker as PCKr } from '@react-native-picker/picker'
import Checkbox from 'expo-checkbox';
import React, { use, useState } from 'react'

{/* TextInput Component */}

interface TextInputProps {
    value: string;
    placeholder?: string;
    onChangeText?: (text: string) => void;
}

export const TextInput: React.FC<TextInputProps> = ({ value, placeholder, onChangeText }) => {
  return (
    <View>
      <TI 
        style={styles.textInput}
        value={value}
        placeholder={placeholder}
        onChangeText={onChangeText}
      />
    </View>
  )
}

{/* Button Component */}

interface ButtonProps {
    text?: string;
    bgc?: string;
    onpress: (text: string) => void;
}

export const Button: React.FC<ButtonProps> = ({ text = "Enviar", bgc = "#2196F3", onpress }) => (
    <TouchableOpacity style={[styles.btn, { backgroundColor: bgc }]} onPress={() => onpress(text)}>
        <Text style={styles.btnText}>{text}</Text>
    </TouchableOpacity>
)

{/* Componente Switch */}

interface SwitchProps {
    isOn: boolean;
    text?: string;
    onValueChange: (value: boolean) => void;
}

export const Switch: React.FC<SwitchProps> = ({ isOn, text='', onValueChange }) => {
    return (
        <View style={styles.switchContainer}>
            {text ? <Text >{text}</Text> : null}
            <RNSwitch value={isOn} onValueChange={onValueChange} />
        </View>
    )
}

{/* Componente picker
    instalar  libreria
    npm install  expo install @react-native-picker/picker
    */}

interface PickerProps {
    selectedValue: string;
    onValueChange: (itemValue: string, itemIndex: number) => void;
    items: { label: string; value: string }[];
    
}
export const PickerComponent: React.FC<PickerProps> = ({ selectedValue, onValueChange, items }) => {
    return (
        <PCKr selectedValue={selectedValue} onValueChange={onValueChange} style={styles.picker}>
            {items.map((item, index) => (
                <PCKr.Item key={index} label={item.label} value={item.value} />
            ))}
        </PCKr>
    )
}

{/* Componente checkbox 
    instalar libreria
    npm install expo-checkbox
    */}

interface CheckboxProps {
    isChecked: boolean;
    onValueChange: (value: boolean) => void;
    label: string;
}

export const CheckboxComponent: React.FC<CheckboxProps> = ({ isChecked, onValueChange, label }) =>  (
        <View style={styles.checkboxContainer}>
            <Text style={styles.checkboxLabel}>{label}</Text>
            <Checkbox value={isChecked} onValueChange={onValueChange} />
        </View>
    )

{/* 6. RadioButton component*/}
interface RadioButtonProps {
    options: string[]; //Lista de opciones
    onSelect: (selected: string) => void; // callback al seleccionar
    }

export const RadioButtonComponent: React.FC<RadioButtonProps> = ({ options, onSelect }) => {
    const [selected, setSelected] = useState<string | null>(null);
    
    const handleSelect = (option: string) => {
        setSelected(option); // Actualiza el estado local
        onSelect(option); // Llama al callback con la opción seleccionada
    };

    return (
        <View style={styles.radioContainer}>
            {options.map((option, index) => (
                <TouchableOpacity 
                    key={index}
                    onPress={() => handleSelect(option)} 
                    style={styles.radioOption}>

                    <View 
                    style={[styles.radioCircle,
                    selected === option && styles.radioCircleSelected   
                    ]}
                    />

                    <Text style={styles.radioLabel}>{option}</Text>
                </TouchableOpacity>
            ))}
        </View>
    )
}

{/* Input password component */}
interface PasswordInputProps {
    value: string;
    placeholder?: string;
    onChangeText?: (text: string) => void;
}

export const PasswordInputComponent: React.FC<PasswordInputProps> = ({ value, placeholder='Contraseña', onChangeText }) => {
    return (
    <TI
        style={styles.textInput}
        value={value}
        placeholder={placeholder}
        onChangeText={onChangeText}
        secureTextEntry
      />
    )
   
}

const styles = StyleSheet.create({
  textInput: {
    height: 44,                 // estándar iOS
    width: '100%',              // evita layouts raros
    borderColor: '#ccc',
    borderWidth: 1,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginBottom: 12,
  },

  btn: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginVertical: 12,
  },

  btnText: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
    fontWeight: '600',
  },

  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 12,
    gap: 10,
  },

  picker: {
    width: '100%',              // MUY IMPORTANTE en iOS
    height: 180,                // CLAVE: evita superposición
    marginVertical: 12,
  },

  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 16,         // más separación visual
    gap: 10,
  },

  checkboxLabel: {
    fontSize: 16,
    color: '#333',
  },

    radioContainer: {
    marginVertical: 12,
  },
    radioOption: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    gap: 10,
  },
    radioCircle: {
    height: 20,
    width: 20,  
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#777',
    alignItems: 'center',
    justifyContent: 'center',
  },
    radioCircleSelected: {
    borderColor: '#2196F3',
    backgroundColor: '#2196F3',
    },  
    radioLabel: {
    fontSize: 16,
    color: '#333',
  },
});