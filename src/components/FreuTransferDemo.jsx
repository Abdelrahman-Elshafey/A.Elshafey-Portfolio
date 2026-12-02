import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ExternalArrow } from './ui.jsx';
import { useLocale } from '../lib/locale.js';

// A small live comparison on FreuTransfer's case study. It asks FreuTransfer's public API through
// this site's own /api/freutransfer path (forwarded by Vercel in production and by Vite locally),
// so the browser never leaves this origin and the Content Security Policy stays 'self'.
const API = '/api/freutransfer/compare';
const DIRECTIONS = [
  { from: 'CHF', to: 'EUR' },
  { from: 'EUR', to: 'CHF' },
];
// The API's own rule: a positive amount with at most 2 decimals.
const AMOUNT = /^(?!0+(\.0+)?$)\d{1,7}(\.\d{1,2})?$/;
const LOCALES = { en: 'en-CH', de: 'de-CH', fr: 'fr-CH', it: 'it-CH' };
const SHOWN = 5;

function useComparison(amount, direction) {
  const [state, setState] = useState({ status: 'loading' });

  useEffect(() => {
    if (!AMOUNT.test(amount)) return undefined;
    const controller = new AbortController();
    // Wait a moment after the last keystroke before asking the API.
    const timer = setTimeout(async () => {
      setState((previous) => ({ ...previous, status: 'loading' }));
      try {
        const query = new URLSearchParams({ from: direction.from, to: direction.to, amount });
        const response = await fetch(`${API}?${query}`, { signal: controller.signal });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        setState({ status: 'ready', data: await response.json() });
      } catch (error) {
        if (error.name !== 'AbortError') setState({ status: 'error' });
      }
    }, 350);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [amount, direction]);

  return state;
}

export default function FreuTransferDemo({ live }) {
  const { t } = useTranslation();
  const { lang } = useLocale();
  const [amount, setAmount] = useState('1000');
  const [direction, setDirection] = useState(DIRECTIONS[0]);
  const state = useComparison(amount, direction);
  const locale = LOCALES[lang] ?? 'en-CH';

  const money = ({ amount: value, currency }) =>
    new Intl.NumberFormat(locale, { style: 'currency', currency, maximumFractionDigits: 2 }).format(Number(value));
  const rows = state.data?.results?.slice(0, SHOWN) ?? [];
  const asOf = state.data?.midRate?.asOf;

  return (
    <div className="flex flex-col gap-5 rounded-2xl border border-line bg-surface p-5 sm:p-7">
      <p className="text-[15px] leading-[1.6] text-muted">{t('demo.intro')}</p>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <label className="flex flex-col gap-1.5 sm:w-48">
          <span className="text-[12px] font-semibold tracking-[0.08em] text-muted uppercase">{t('demo.amount')}</span>
          <span className="flex items-center rounded-xl border border-line bg-page focus-within:border-line-strong">
            <input
              inputMode="decimal"
              value={amount}
              onChange={(event) => setAmount(event.target.value.replace(',', '.').trim())}
              aria-invalid={!AMOUNT.test(amount)}
              className="w-full min-w-0 bg-transparent px-3.5 py-2.5 text-[16px] font-medium tabular-nums outline-none"
            />
            <span className="pr-3.5 text-[13px] text-muted">{direction.from}</span>
          </span>
        </label>
        <div role="radiogroup" aria-label={t('demo.direction')} className="flex gap-1 rounded-xl border border-line bg-page p-1">
          {DIRECTIONS.map((option) => {
            const active = option === direction;
            return (
              <button
                key={option.from}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setDirection(option)}
                className={`cursor-pointer rounded-lg px-3.5 py-2 text-[14px] font-medium transition-colors ${
                  active ? 'bg-surface text-fg shadow-sm' : 'text-muted hover:text-fg'
                }`}
              >
                {option.from} → {option.to}
              </button>
            );
          })}
        </div>
      </div>

      <div aria-live="polite" aria-busy={state.status === 'loading'} className="flex flex-col gap-3">
        {state.status === 'error' ? (
          <p className="text-[14px] text-muted">{t('demo.error')}</p>
        ) : (
          <table className={`w-full text-left text-[14px] transition-opacity ${state.status === 'loading' ? 'opacity-50' : ''}`}>
            <thead>
              <tr className="border-b border-line text-[12px] text-muted">
                <th scope="col" className="w-8 py-2 font-medium">
                  #
                </th>
                <th scope="col" className="py-2 font-medium">
                  {t('demo.provider')}
                </th>
                <th scope="col" className="py-2 text-right font-medium">
                  {t('demo.arrives')}
                </th>
                <th scope="col" className="hidden py-2 text-right font-medium sm:table-cell">
                  {t('demo.cost')}
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 && (
                <tr>
                  <td colSpan={4} className="py-4 text-muted">
                    {t('demo.loading')}
                  </td>
                </tr>
              )}
              {rows.map((row) => (
                <tr key={row.providerId} className="border-b border-line last:border-0">
                  <td className="py-2.5 text-muted tabular-nums">{row.rank}</td>
                  <td className="py-2.5 font-medium">{row.providerName}</td>
                  <td className="py-2.5 text-right font-semibold tabular-nums">{money(row.received)}</td>
                  <td className="hidden py-2.5 text-right text-muted tabular-nums sm:table-cell">
                    {money(row.totalCost)} · {row.totalCostPercent}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className="flex flex-col gap-2 text-[12px] text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>{asOf ? t('demo.source', { date: new Intl.DateTimeFormat(locale).format(new Date(asOf)) }) : ' '}</p>
        <a
          href={`${live}/${lang}`}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex min-h-6 items-center gap-1.5 text-[13px] font-medium text-soft transition-colors hover:text-fg"
        >
          {t('demo.open')} <ExternalArrow />
        </a>
      </div>
    </div>
  );
}
