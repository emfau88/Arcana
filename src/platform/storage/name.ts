// A separate design preview on the same origin (GitHub Pages /preview/) gets its own
// database so it never reads or migrates the data of the main preview.
export const DB_NAME = import.meta.env.VITE_STORAGE_NAMESPACE
  ? `personal-oracle-${import.meta.env.VITE_STORAGE_NAMESPACE}`
  : 'personal-oracle';
