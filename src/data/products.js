export const products = [
  { id: 'keyboard', name: 'Mechanical Keyboard', category: 'Input devices', price: 8900, color: 'blue' },
  { id: 'mouse', name: 'Wireless Mouse', category: 'Input devices', price: 3500, color: 'violet' },
  { id: 'headphones', name: 'Studio Headphones', category: 'Audio', price: 6900, color: 'mint' },
  { id: 'monitor', name: '27-inch Display', category: 'Displays', price: 24900, color: 'amber' },
];

const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

export function formatPrice(cents) {
  return currency.format(cents / 100);
}