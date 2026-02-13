import { Text, View, StyleSheet, ScrollView as SV, Animated } from 'react-native';


interface ScrollViewProps{
  children: React.ReactNode;
}

export const ScrollView: React.FC<ScrollViewProps> = ({ children }) => {
  return (
    <SV contentContainerStyle={styles.container}>
      {children}
    </SV>
  );
};

interface ScrollViewDesProps{
  children: React.ReactNode;
  scrollY: Animated.Value;
  headerMaxHeight?: number; // Altura máxima del header para ajustar padding
}


const HEADER_MAX_HEIGHT = 250;

import { useWindowDimensions } from 'react-native';

export const ScrollViewDes: React.FC<ScrollViewDesProps> = ({ 
  children, 
  scrollY, 
  headerMaxHeight = HEADER_MAX_HEIGHT 
}) => {
  const { height } = useWindowDimensions();
  return (
    <Animated.ScrollView
      style={styles.scrollView}
      contentContainerStyle={[
        styles.contentContainer,
        { minHeight: height }
      ]}
      onScroll={Animated.event(
        [{ nativeEvent: { contentOffset: { y: scrollY } } }],
        { useNativeDriver: false }
      )}
      scrollEventThrottle={16}
    >
      {children}
    </Animated.ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 10,
  },
    scrollView: {
        flex: 1,
    },
    contentContainer: {
        paddingTop: 10,
        paddingHorizontal: 10,
        justifyContent: 'center',
        alignItems: 'center',

    },
});

