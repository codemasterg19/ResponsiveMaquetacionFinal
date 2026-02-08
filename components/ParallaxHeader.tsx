import { StyleSheet, Text, View, Animated } from 'react-native'


interface ParallaxHeaderProps {
    title: string;
    backgroundImage: any;
    scrollY: Animated.Value;
    maxHeight?: number; // Altura máxima personalizable
    minHeight?: number; // Altura mínima personalizable
}

const ParallaxHeader: React.FC<ParallaxHeaderProps> = ({ 
    title, 
    backgroundImage, 
    scrollY, 
    maxHeight = 250,  // Por defecto 250
    minHeight = 120   // Por defecto 120
}) => {
    const HeaderHight = scrollY.interpolate({
        inputRange: [0, maxHeight],
        outputRange: [maxHeight, minHeight], // Altura del header al hacer scroll
        extrapolate: 'clamp',
    });

    const titleOpacity = scrollY.interpolate({
        inputRange: [maxHeight * 0.4, maxHeight * 0.88],
        outputRange: [1, 0.5], // Se desvanece al hacer scroll
        extrapolate: 'clamp',
    });
      // 🔹 Movimiento del título (sensación de profundidad)
    const titleTranslateY = scrollY.interpolate({
        inputRange: [0, maxHeight],
        outputRange: [0, -30],
        extrapolate: 'clamp',
    });
  return (
    <Animated.View style={[styles.header, { height: HeaderHight }]}>
      <Animated.Image
        source={backgroundImage}
        style={[styles.backgroundImage, { height: HeaderHight }]}
        resizeMode="cover"
      />
      <Animated.View style={[
          styles.titleContainer,
          {
            opacity: titleOpacity,
            transform: [{ translateY: titleTranslateY }],
          },
        ]}
      >
        <Text style={styles.title}>{title}</Text>
      </Animated.View>
    </Animated.View>
  )
}

const styles = StyleSheet.create({
    header: {
        width: '100%',
        position: 'absolute',
        top: 0,
        left: 0,
        zIndex: 1,
        overflow: 'hidden',
    },
    backgroundImage: {
        width: '100%',
        position: 'absolute',
    },
    titleContainer: {
        position: 'absolute',
        bottom: 20,
        left: 20,
    },
    title: {
        color: '#fff',
        fontSize: 24,
        fontWeight: 'bold',
    },
})

export default ParallaxHeader;