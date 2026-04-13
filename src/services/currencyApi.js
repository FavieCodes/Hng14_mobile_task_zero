import axios from 'axios';

// Using exchangerate-api.com (free, no API key needed for basic usage)
const BASE_URL = 'https://api.exchangerate-api.com/v4/latest/';

export const getExchangeRates = async (baseCurrency) => {
  try {
    const response = await axios.get(`${BASE_URL}${baseCurrency}`);
    return response.data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};