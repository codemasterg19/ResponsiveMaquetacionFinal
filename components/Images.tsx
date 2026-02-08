import React, { useState } from 'react';
import { StyleSheet, Text, View, Image as Img, Button as Btn } from 'react-native'
import * as ImagePicker from 'expo-image-picker';


interface ImageProps {
    source: any;
    width?: number;
    height?: number;
    escalado?: number;
}


const Image: React.FC<ImageProps> = ({ source, width = 200, height = 200, escalado = 1 }: ImageProps) => {
    const ancho = width * escalado;
    const alto = height * escalado;
  return (
    <View style={[styles.card, { width, height }]}>
      <Img 
        source={source} 
        style={[styles.image, { width: ancho, height: alto }]} 
        resizeMode="cover"
      />
    </View>
  )
}

interface ImgPckrPops {
    width?: number;
    height?: number;
    color?: string;
}

export const ImgPckr: React.FC<ImgPckrPops> = ({ width = 200, height = 200, color = '#fff' }) => {
    const [selectedImage, setSelectedImage] = useState<string | null>(null);        

    const selectImage = async () => {
        // Lógica para seleccionar imagen desde la galería
        const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();

        if (permissionResult.granted === false) {
            alert("Necesitamos acceso a la galería!");
            return;
        }

        //lanzae la biblioteca de imágenes
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images', 'videos'],
            allowsEditing: true,
            aspect: [4, 3],
            quality: 1,
        });

        if (!result.canceled) {
            setSelectedImage(result.assets[0].uri); // Actualiza la imagen seleccionada
        }
    }   


    return (
        <View style={[styles.contenedor, {backgroundColor: color }]}>
            <Btn title="Seleccionar Imagen" onPress={selectImage} />
            {selectedImage && (
                <Img 
                    source={{ uri: selectedImage }} 
                    style={{ width: width, height: height, marginTop: 5 }} 
                    resizeMode="cover"
                />
            )}  
        </View>
    )
}

const styles = StyleSheet.create({
    card: {
        borderRadius: 5,
        overflow: 'hidden',
        padding: 10,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.5,
        shadowRadius: 4,
        alignItems: 'center',
        justifyContent: 'center',
    },
    image: {
        borderRadius: 5,
        
    },
    contenedor: {
        flex : 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 10,
    },

})

export default Image