import { useLocale } from './locale.js';

// The CV in each language it exists in. Visitors get the one in the site's language when there is
// one (German on /de), the English one otherwise; `other` is the remaining version, offered as a
// second link in the Contact section.
const CVS = {
  en: { href: '/cv/Abdelrahman-Elshafey-CV.pdf', download: 'Abdelrahman-Elshafey-CV.pdf' },
  de: { href: '/cv/Abdelrahman-Elshafey-Lebenslauf.pdf', download: 'Abdelrahman-Elshafey-Lebenslauf.pdf' },
};

export function useCv() {
  const { lang } = useLocale();
  const own = lang === 'de' ? 'de' : 'en';
  const other = own === 'de' ? 'en' : 'de';
  return { ...CVS[own], lang: own, other: { ...CVS[other], lang: other } };
}
