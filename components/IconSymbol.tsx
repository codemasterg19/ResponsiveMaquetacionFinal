import React from "react";
import { View } from "react-native";   
import { MaterialIcons } from "@expo/vector-icons";

interface IconSymbolProps {
    //Lista de nombres de iconos disponibles en MaterialIcons aqui: http://icons.expo.fyi/
  name: keyof typeof MaterialIcons.glyphMap; // asegura que el nombre es válido
  size?: number; // tamaño opcional
  color?: string;  // color opcional
}

const IconSymbol: React.FC<IconSymbolProps> = ({ name, size = 24, color = "black" }) => {
  return (
    <View> 
        <MaterialIcons name={name} size={size} color={color} />
    </View>
  );
}

export default IconSymbol;