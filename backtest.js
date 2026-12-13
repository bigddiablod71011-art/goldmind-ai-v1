
import fs from 'node:fs';

const csv = fs.readFileSync('XAUUSD_Daily.csv', 'utf8');

const candles = csv.trim().split('\n').slice(1).map(row => {
  const values = row.split(',').map(Number);

  return {
    timestamp: values[0],
    open: values[1],
    high: values[2],
    low: values[3],
    close: values[4],
    volume: values[5]
  };
});

const startingBalance = 5000;
let balance = startingBalance;
let trades = 0;
let wins = 0;

for (let i = 20; i < candles.length - 1; i++) {
  const recent = candles.slice(i - 20, i);

  const average = recent.reduce(
    (sum, candle) => sum + candle.close,
    0
  ) / 20;

  const previous = candles[i - 1];
  const current = candles[i];
  const next = candles[i + 1];

  if (previous.close <= average && current.close > average) {
    trades++;

    const change = next.close - current.close;

    if (change > 0) wins++;

    balance += change;
  }
}

console.log('=== GOLDMIND AI ===');
console.log('Strategy: 20-day moving average');
console.log('Starting simulated balance: $' + startingBalance);
console.log('Final simulated balance: $' + balance.toFixed(2));
console.log('Profit/Loss: $' + (balance - startingBalance).toFixed(2));
console.log('Total trades: ' + trades);
console.log('Winning trades: ' + wins);
console.log(
  'Win rate: ' +
  (trades ? (wins / trades * 100).toFixed(2) + '%' : 'No trades')
);
