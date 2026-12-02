import { Link, useLocation, useNavigate } from 'react-router';
import { useTranslation } from 'react-i18next';
import { LANGUAGES, localizePath, useLocale } from '../lib/locale.js';

// The two looks: a compact segmented control in the top bar, larger buttons in the phone menu.
const styles = {
  bar: {
    group: 'flex shrink-0 items-center rounded-full border border-line p-0.5',
    item: 'min-w-9 rounded-full px-2 py-1 text-[12px]',
    active: 'bg-fg/10 text-fg',
    idle: 'text-muted hover:text-fg',
  },
  menu: {
    group: 'grid grid-cols-4 gap-2',
    item: 'rounded-full border py-2.5 text-[14px]',
    active: 'border-accent/40 bg-accent/10 text-fg',
    idle: 'border-line text-soft hover:text-fg',
  },
};

// EN · DE · FR · IT in the top bar (and the phone menu) — switching keeps the visitor on the same page.
export default function LanguageSwitcher({ variant = 'bar' }) {
  const look = styles[variant];
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { hash } = useLocation();
  const { lang, path } = useLocale();

  // Load the new language's texts first, then change the address, so the page
  // never goes blank (and jumps to the top) while the texts download.
  // The #section is read from the address bar at the click: it follows the scroll, so it can be
  // newer than the one this link was drawn with.
  async function switchTo(event, other) {
    const opensNewTab = event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0;
    if (opensNewTab || other === lang) return;
    event.preventDefault();
    await i18n.changeLanguage(other);
    navigate(localizePath(path + window.location.hash, other), { preventScrollReset: true });
  }

  return (
    <div role="group" aria-label={t('language.label')} className={look.group}>
      {LANGUAGES.map((other) => {
        const active = other === lang;
        const target = localizePath(path + hash, other);
        return (
          <Link
            key={other}
            to={target}
            onClick={(event) => switchTo(event, other)}
            hrefLang={other}
            lang={other}
            aria-current={active ? 'true' : undefined}
            className={`text-center font-medium uppercase transition-colors duration-200 ${look.item} ${
              active ? look.active : look.idle
            }`}
          >
            {other}
          </Link>
        );
      })}
    </div>
  );
}
