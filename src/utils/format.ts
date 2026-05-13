const formatter = new Intl.NumberFormat('es-MX', {
  style: 'currency',
  currency: 'MXN',
});

export const formatPrice = (value?: number): string =>
  formatter.format(value ?? 0);
