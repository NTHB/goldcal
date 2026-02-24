'use client';

import { useState } from 'react';

export default function ExchangeCalculator() {
  const [usdAmount, setUsdAmount] = useState('');
  const [thbAmount, setThbAmount] = useState<number | null>(null);
  const [rate, setRate] = useState<number | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Fetch exchange rate
    const res = await fetch('https://api.exchangerate-api.com/v4/latest/USD');
    const data = await res.json();
    const exchangeRate = data.rates.THB;
    
    // Calculate
    const usd = parseFloat(usdAmount);
    const thb = usd * exchangeRate * 0.4729; // Assuming 1 gram of gold is 0.4729 ounces
    
    setRate(exchangeRate);
    setThbAmount(thb);
  };

  return (
    <div className="max-w-md mx-auto sm:items-start">
      <h1 className="text-2xl font-bold mb-4">Gold in USD to THB Calculator</h1>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">
            Amount in USD
          </label>
          <input
            type="number"
            value={usdAmount}
            onChange={(e) => setUsdAmount(e.target.value)}
            placeholder="Enter USD amount"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>
        
        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition"
        >
          Calculate
        </button>
      </form>

      {thbAmount !== null && rate !== null && (
        <div className="mt-6 p-4 bg-gray-100 rounded-lg">
          <p className="text-3xl font-semibold text-green-600">
            {thbAmount.toFixed(2)} THB
          </p>
          <p className="text-sm text-gray-600 mt-2">
            Formula: {usdAmount} USD × {rate.toFixed(4)} x 0.4729 = {thbAmount.toFixed(2)} THB
          </p>
        </div>
      )}
    </div>
  );
}