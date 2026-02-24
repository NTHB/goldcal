'use client';

import { useEffect, useState } from 'react';

export default function ExchangeRate() {
  const [rate, setRate] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://api.exchangerate-api.com/v4/latest/USD')
      .then((res) => res.json())
      .then((data) => {
        setRate(data.rates.THB);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error fetching exchange rate:', error);
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Loading...</div>;
  if (!rate) return <div>Error loading rate</div>;

  return (
    <div className='sm:items-start'>
      <h1>USD to THB Exchange Rate</h1>
      <p>1 USD = {rate.toFixed(2)} THB</p>
      <p className="text-sm text-gray-500">Last updated: {new Date().toLocaleString()}</p>
    </div>
  );
}