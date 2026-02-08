import { StyleSheet, Text, View } from 'react-native'

interface CardProps {
  title?: string;
  width?: number | string;
  height?: number | string;
  backgroundColor?: string;
  margin?: number;
  children?: React.ReactNode;
}

const Card: React.FC<CardProps> = ({ 
  title = "", 
  width = 200, 
  height, 
  backgroundColor = '#fff',
  margin = 10,
  children 
}) => {
  return (
    <View style={[
      styles.card, 
      { 
        width,
        backgroundColor,
        margin,
        ...(height ? { height } : {}) 
      }
    ]}>
      {title ? <Text style={styles.title}>{title}</Text> : null}
      {children}
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    padding: 20,
    borderRadius: 10,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
    color: '#333',
  },
})

export default Card