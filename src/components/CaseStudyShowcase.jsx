import { useTranslation } from 'react-i18next';
import urconnectionDesktop from '../assets/images/urconnection-desktop.webp';
import urconnectionMobile from '../assets/images/urconnection-mobile.webp';
import harmonySmilesDesktop from '../assets/images/harmonysmiles-desktop.webp';
import harmonySmilesMobile from '../assets/images/harmonysmiles-mobile.webp';
import freutransferDesktop from '../assets/images/freutransfer-desktop.webp';
import freutransferMobile from '../assets/images/freutransfer-mobile.webp';
import portfolioDesktop from '../assets/images/portfolio-desktop.webp';
import portfolioMobile from '../assets/images/portfolio-mobile.webp';

// Each case study shows two real screens: the website on desktop and on a phone.
// `screen` is the colour behind each screenshot while it loads.
// `fit: 'contain'` letterboxes screenshots whose shape differs from the frames (16:10 and
// 360:634) instead of cropping them; `screen` then fills the bars.
const screens = {
  urconnection: { desktop: urconnectionDesktop, mobile: urconnectionMobile, screen: 'bg-black', fit: 'contain' },
  harmonysmiles: { desktop: harmonySmilesDesktop, mobile: harmonySmilesMobile, screen: 'bg-white' },
  freutransfer: { desktop: freutransferDesktop, mobile: freutransferMobile, screen: 'bg-black' },
  portfolio: { desktop: portfolioDesktop, mobile: portfolioMobile, screen: 'bg-page' },
};

const shot = 'group/shot overflow-hidden transition-[translate,box-shadow] duration-500 ease-out-soft hover:-translate-y-1';
const zoomImage =
  'size-full transition-[scale] duration-[700ms] ease-out-soft group-hover/shot:scale-[1.03]';

export default function CaseStudyShowcase({ type }) {
  const { t } = useTranslation('content', { keyPrefix: `showcase.${type}` });
  const set = screens[type];
  if (!set) return null;
  const image = `${zoomImage} ${set.fit === 'contain' ? 'object-contain' : 'object-cover object-top'}`;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-line bg-sunken p-4 sm:p-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[15%] -top-1/3 h-2/3 rounded-full bg-accent/10 blur-3xl"
      />
      <div className="relative grid grid-cols-1 items-end gap-5 sm:grid-cols-[1fr_0.355fr] sm:gap-6">
        <div
          className={`${shot} aspect-[16/10] rounded-xl border border-line-strong shadow-[0_24px_60px_-24px_rgb(0_0_0/0.7)] ${set.screen}`}
        >
          <img className={image} src={set.desktop} alt={t('desktopAlt')} loading="lazy" />
        </div>
        <div
          className={`${shot} mx-auto aspect-[360/634] w-[200px] rounded-[22px] border-[3px] border-[#b7b6ae] shadow-[0_24px_60px_-24px_rgb(0_0_0/0.7)] sm:w-full ${set.screen}`}
        >
          <img className={image} src={set.mobile} alt={t('mobileAlt')} loading="lazy" />
        </div>
      </div>
    </div>
  );
}
