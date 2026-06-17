import { useContext } from 'react';
import { ComandaContext } from './comandaContext.js';

export function useComanda() {
  const ctx = useContext(ComandaContext);
  if (!ctx) throw new Error('useComanda must be used within a ComandaProvider');
  return ctx;
}
