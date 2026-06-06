import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './en.json';
import fa from './fa.json';

export const UI_LOCALES = ['en', 'fa'] as const;
export type UiLocale = (typeof UI_LOCALES)[number];
export const RTL_LOCALES: UiLocale[] = ['fa'];

const stored = (localStorage.getItem('pc-ui-lang') as UiLocale) || 'en';

i18n.use(initReactI18next).init({
  resources: { en: { translation: en }, fa: { translation: fa } },
  lng: stored,
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
});

export function setUiLocale(locale: UiLocale) {
  localStorage.setItem('pc-ui-lang', locale);
  i18n.changeLanguage(locale);
  applyUiDir(locale);
}

export function applyUiDir(locale: UiLocale) {
  const dir = RTL_LOCALES.includes(locale) ? 'rtl' : 'ltr';
  document.documentElement.setAttribute('dir', dir);
  document.documentElement.setAttribute('lang', locale);
}

applyUiDir(stored);

export default i18n;
