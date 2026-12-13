
import { getHistoricalRates } from 'dukascopy-node';
import fs from 'node:fs/promises';

const data = await getHistoricalRates({
  instrument: 'xauusd',
  dates: {
    from: '2000-01-01',
    to: '2026-12-02'
  },
  timeframe: 'd1',
  format: 'csv'
});

await fs.writeFile('XAUUSD_Daily.csv', data);

console.log('Gold data saved successfully!');
