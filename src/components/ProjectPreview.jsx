import { useTranslation } from 'react-i18next';
import urconnectionDesktop from '../assets/images/urconnection-desktop.webp';
import harmonySmilesDesktop from '../assets/images/harmonysmiles-desktop.webp';
import freutransferDesktop from '../assets/images/freutransfer-desktop.webp';

// featured: the wide card on the home page, where the screenshot fills its half of the card.
function ScreenshotPreview({ src, alt, featured }) {
  const size = featured ? 'md:aspect-auto md:h-full md:min-h-[320px]' : 'sm:aspect-auto sm:h-[208px]';
  return (
    <div className={`aspect-[2.1] shrink-0 overflow-hidden ${size}`}>
      {/* On hover the screenshot slowly pans down to show more of the page. */}
      <img
        className="size-full object-cover object-top transition-[object-position] duration-[2500ms] ease-in-out group-hover:object-bottom"
        src={src}
        alt={alt}
        loading="lazy"
      />
    </div>
  );
}

function UrConnectionPreview({ featured }) {
  const { t } = useTranslation('content');
  return <ScreenshotPreview src={urconnectionDesktop} alt={t('previews.urconnection')} featured={featured} />;
}

function HarmonySmilesPreview({ featured }) {
  const { t } = useTranslation('content');
  return <ScreenshotPreview src={harmonySmilesDesktop} alt={t('previews.harmonysmiles')} featured={featured} />;
}

function FreuTransferPreview({ featured }) {
  const { t } = useTranslation('content');
  return <ScreenshotPreview src={freutransferDesktop} alt={t('previews.freutransfer')} featured={featured} />;
}

const previews = {
  urconnection: UrConnectionPreview,
  harmonysmiles: HarmonySmilesPreview,
  freutransfer: FreuTransferPreview,
};

export default function ProjectPreview({ type, featured = false }) {
  const Preview = previews[type];
  return Preview ? <Preview featured={featured} /> : null;
}
