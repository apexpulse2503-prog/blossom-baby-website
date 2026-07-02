import { useContext } from 'react';
import { LocalizationContext } from './LocalizationContext';

export function useLocalization() {
  const value = useContext(LocalizationContext);
  if (!value) throw new Error('useLocalization must be used inside TranslationProvider');
  return value;
}
