export const formatCurrency = (amount: number, currency: string = 'USD'): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(amount);
};

export const parseCurrency = (value: string): number => {
  // Remove currency symbols and commas, then parse as float
  const cleanValue = value.replace(/[$,]/g, '');
  return parseFloat(cleanValue) || 0;
}; 