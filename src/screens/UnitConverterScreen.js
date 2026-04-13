import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';

export default function UnitConverterScreen() {
  const [inputValue, setInputValue] = useState('');
  const [fromUnit, setFromUnit] = useState('meters');
  const [toUnit, setToUnit] = useState('feet');
  const [result, setResult] = useState(null);

  const conversionRates = {
    // Length conversions (to meters)
    meters: 1,
    feet: 0.3048,
    kilometers: 1000,
    miles: 1609.34,
    // Temperature (special handling)
    celsius: 'celsius',
    fahrenheit: 'fahrenheit',
    // Weight (to kilograms)
    kg: 1,
    lbs: 0.453592,
    grams: 0.001,
  };

  const convert = () => {
    if (!inputValue) {
      setResult('Enter a value');
      return;
    }

    const numValue = parseFloat(inputValue);
    if (isNaN(numValue)) {
      setResult('Invalid number');
      return;
    }

    let converted;

    // Temperature conversion (special case)
    if (fromUnit === 'celsius' && toUnit === 'fahrenheit') {
      converted = (numValue * 9/5) + 32;
    } else if (fromUnit === 'fahrenheit' && toUnit === 'celsius') {
      converted = (numValue - 32) * 5/9;
    }
    // Standard unit conversions
    else {
      const inBase = numValue * conversionRates[fromUnit];
      converted = inBase / conversionRates[toUnit];
    }

    setResult(`${numValue} ${fromUnit} = ${converted.toFixed(2)} ${toUnit}`);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Unit Converter</Text>

      <Text style={styles.label}>Value:</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        placeholder="Enter value"
        value={inputValue}
        onChangeText={setInputValue}
      />

      <Text style={styles.label}>From:</Text>
      <View style={styles.pickerContainer}>
        <Picker selectedValue={fromUnit} onValueChange={setFromUnit}>
          <Picker.Item label="Meters" value="meters" />
          <Picker.Item label="Feet" value="feet" />
          <Picker.Item label="Kilometers" value="kilometers" />
          <Picker.Item label="Miles" value="miles" />
          <Picker.Item label="Celsius" value="celsius" />
          <Picker.Item label="Fahrenheit" value="fahrenheit" />
          <Picker.Item label="Kilograms" value="kg" />
          <Picker.Item label="Pounds" value="lbs" />
          <Picker.Item label="Grams" value="grams" />
        </Picker>
      </View>

      <Text style={styles.label}>To:</Text>
      <View style={styles.pickerContainer}>
        <Picker selectedValue={toUnit} onValueChange={setToUnit}>
          <Picker.Item label="Meters" value="meters" />
          <Picker.Item label="Feet" value="feet" />
          <Picker.Item label="Kilometers" value="kilometers" />
          <Picker.Item label="Miles" value="miles" />
          <Picker.Item label="Celsius" value="celsius" />
          <Picker.Item label="Fahrenheit" value="fahrenheit" />
          <Picker.Item label="Kilograms" value="kg" />
          <Picker.Item label="Pounds" value="lbs" />
          <Picker.Item label="Grams" value="grams" />
        </Picker>
      </View>

      <TouchableOpacity style={styles.button} onPress={convert}>
        <Text style={styles.buttonText}>Convert</Text>
      </TouchableOpacity>

      {result && <Text style={styles.result}>{result}</Text>}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: '#f5f5f5', flexGrow: 1 },
  title: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', marginBottom: 20, color: '#333' },
  label: { fontSize: 16, fontWeight: '600', marginTop: 10, marginBottom: 5, color: '#555' },
  input: { backgroundColor: 'white', padding: 12, borderRadius: 8, fontSize: 16, borderWidth: 1, borderColor: '#ddd' },
  pickerContainer: { backgroundColor: 'white', borderRadius: 8, borderWidth: 1, borderColor: '#ddd', marginBottom: 10 },
  button: { backgroundColor: '#007AFF', padding: 15, borderRadius: 8, alignItems: 'center', marginTop: 20 },
  buttonText: { color: 'white', fontSize: 18, fontWeight: '600' },
  result: { fontSize: 20, fontWeight: 'bold', textAlign: 'center', marginTop: 20, color: '#007AFF' },
});