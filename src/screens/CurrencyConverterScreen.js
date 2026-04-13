import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { getExchangeRates } from '../services/currencyApi';

export default function CurrencyConverterScreen() {
  const [amount, setAmount] = useState('');
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('EUR');
  const [result, setResult] = useState(null);
  const [rates, setRates] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const currencies = ['USD', 'EUR', 'GBP', 'JPY', 'CAD', 'AUD', 'CHF', 'CNY', 'INR', 'BRL'];

  useEffect(() => {
    loadRates();
  }, [fromCurrency]);

  const loadRates = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getExchangeRates(fromCurrency);
      setRates(data.rates);
    } catch (err) {
      setError('Failed to load exchange rates. Check your internet.');
    } finally {
      setLoading(false);
    }
  };

  const convert = () => {
    if (!amount) {
      setResult('Enter an amount');
      return;
    }

    const numAmount = parseFloat(amount);
    if (isNaN(numAmount)) {
      setResult('Invalid amount');
      return;
    }

    if (rates[toCurrency]) {
      const converted = numAmount * rates[toCurrency];
      setResult(`${numAmount} ${fromCurrency} = ${converted.toFixed(2)} ${toCurrency}`);
    } else {
      setResult('Conversion rate not available');
    }
  };

  const swapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Currency Converter</Text>
      <Text style={styles.subtitle}>Live exchange rates</Text>

      <Text style={styles.label}>Amount:</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        placeholder="Enter amount"
        value={amount}
        onChangeText={setAmount}
      />

      <Text style={styles.label}>From:</Text>
      <View style={styles.pickerContainer}>
        <Picker selectedValue={fromCurrency} onValueChange={setFromCurrency}>
          {currencies.map(currency => (
            <Picker.Item key={currency} label={currency} value={currency} />
          ))}
        </Picker>
      </View>

      <TouchableOpacity style={styles.swapButton} onPress={swapCurrencies}>
        <Text style={styles.swapText}>↑↓ Swap Currencies</Text>
      </TouchableOpacity>

      <Text style={styles.label}>To:</Text>
      <View style={styles.pickerContainer}>
        <Picker selectedValue={toCurrency} onValueChange={setToCurrency}>
          {currencies.map(currency => (
            <Picker.Item key={currency} label={currency} value={currency} />
          ))}
        </Picker>
      </View>

      <TouchableOpacity style={styles.button} onPress={convert}>
        <Text style={styles.buttonText}>Convert</Text>
      </TouchableOpacity>

      {loading && <ActivityIndicator size="large" color="#007AFF" style={{ marginTop: 20 }} />}
      {error && <Text style={styles.error}>{error}</Text>}
      {result && <Text style={styles.result}>{result}</Text>}
      
      {!loading && !error && rates[toCurrency] && (
        <Text style={styles.rate}>Rate: 1 {fromCurrency} = {rates[toCurrency].toFixed(4)} {toCurrency}</Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: '#f5f5f5', flexGrow: 1 },
  title: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', color: '#333', marginBottom: 5 },
  subtitle: { fontSize: 14, textAlign: 'center', color: '#666', marginBottom: 20 },
  label: { fontSize: 16, fontWeight: '600', marginTop: 10, marginBottom: 5, color: '#555' },
  input: { backgroundColor: 'white', padding: 12, borderRadius: 8, fontSize: 16, borderWidth: 1, borderColor: '#ddd' },
  pickerContainer: { backgroundColor: 'white', borderRadius: 8, borderWidth: 1, borderColor: '#ddd', marginBottom: 10 },
  swapButton: { alignItems: 'center', padding: 10, marginVertical: 5 },
  swapText: { color: '#007AFF', fontSize: 16, fontWeight: '600' },
  button: { backgroundColor: '#007AFF', padding: 15, borderRadius: 8, alignItems: 'center', marginTop: 10 },
  buttonText: { color: 'white', fontSize: 18, fontWeight: '600' },
  result: { fontSize: 20, fontWeight: 'bold', textAlign: 'center', marginTop: 20, color: '#007AFF' },
  error: { color: 'red', textAlign: 'center', marginTop: 10 },
  rate: { textAlign: 'center', marginTop: 15, color: '#666', fontSize: 14 },
});