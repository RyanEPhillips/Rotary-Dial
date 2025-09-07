import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';

const numbers = ['1','2','3','4','5','6','7','8','9','0','⌫', '#','*', ' ',];
const { width } = Dimensions.get('window');
const RADIUS = width * 0.35; // adjust radius size based on screen

const App: React.FC = () => {
  const handlePress = (num: string) => {
    console.log(num);
  };

  return (
    <View style={styles.container}>
      {numbers.map((num, index) => {
        const angle = (2 * Math.PI * index) / numbers.length; // evenly spaced
        const x = RADIUS * Math.cos(angle);
        const y = RADIUS * Math.sin(angle);

        return (
          <TouchableOpacity
            key={num}
            onPress={() => handlePress(num)}
            style={[
              styles.button,
              {
                position: 'absolute',
                left: width / 2 + x - 30,  // center horizontally
                top: width / 2 + y - 30,   // center vertically
              },
            ]}>
            <Text style={styles.buttonText}>{num}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'black',
  },
  inputText: {
    fontSize: 30,
    marginBottom: 20,
    fontWeight: 'bold',
  },
  dial: {
    width: 300,
    height: 300,
    borderRadius: 150,
    borderWidth: 3,
    borderColor: '#333',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    backgroundColor: '#3010e7ff',
  },
  button: {
    position: 'absolute',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffffffff',
    borderColor: 'black',
    borderWidth: 2,
  },
  buttonText: {
    color: 'black',
    fontSize: 24,
    fontWeight: 'bold',
  },
});

export default App;
