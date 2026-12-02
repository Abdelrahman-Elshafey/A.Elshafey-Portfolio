// The site's animation building blocks, on the Motion library (motion.dev).
// The <LazyMotion> and <MotionConfig> in main.jsx load its features once and switch movement
// off for visitors who ask their system for reduced motion (things then simply appear).
import { useEffect, useRef } from 'react';
import { animate, m, useInView, useMotionValue, useReducedMotion, useSpring } from 'motion/react';

export const EASE_OUT = [0.22, 1, 0.36, 1];

// Starts when 10% of the element is inside the window, and plays once.
const VIEWPORT = { once: true, margin: '0px 0px -10% 0px' };

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_OUT } },
};

// Fades and slides up into place when it scrolls into view.
export function Reveal({ as = 'div', delay = 0, className, children, ...props }) {
  const Tag = m[as];
  return (
    <Tag
      initial="hidden"
      whileInView="shown"
      viewport={VIEWPORT}
      variants={fadeUp}
      transition={{ delay }}
      className={className}
      {...props}
    >
      {children}
    </Tag>
  );
}

// A list whose items (<RevealItem>) come in one after another when it scrolls into view.
export function RevealGroup({ as = 'div', stagger = 0.08, delay = 0, className, children, ...props }) {
  const Tag = m[as];
  return (
    <Tag
      initial="hidden"
      whileInView="shown"
      viewport={VIEWPORT}
      variants={{ hidden: {}, shown: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
      className={className}
      {...props}
    >
      {children}
    </Tag>
  );
}

export function RevealItem({ as = 'div', className, children, ...props }) {
  const Tag = m[as];
  return (
    <Tag variants={fadeUp} className={className} {...props}>
      {children}
    </Tag>
  );
}

// Text whose words rise one after another from behind an invisible edge, on load.
// Screen readers get the plain text; the moving words are hidden from them.
export function WordsRise({ text, delay = 0, stagger = 0.07 }) {
  const words = text.split(' ');
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, index) => (
          <span key={`${word}-${index}`}>
            {/* The padding keeps descenders (y, g) from being cut by the edge. */}
            <span className="mb-[-0.15em] inline-block overflow-hidden pb-[0.15em] align-bottom">
              <m.span
                className="inline-block"
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, ease: EASE_OUT, delay: delay + index * stagger }}
              >
                {word}
              </m.span>
            </span>
            {index < words.length - 1 && ' '}
          </span>
        ))}
      </span>
    </>
  );
}

// Text before the number, the number, text after it.
const NUMBER = /^(\D*)(\d+)(.*)$/;

// A number like "~490" or "5+" that counts up from zero when it scrolls into view.
// Values without a number are shown as they are.
export function CountUp({ value, duration = 1.4 }) {
  const ref = useRef(null);
  // Starts as soon as any part of the number is on screen: it must never sit visible at 0.
  const inView = useInView(ref, { once: true });
  const reduceMotion = useReducedMotion();
  const match = NUMBER.exec(value);

  useEffect(() => {
    const parts = NUMBER.exec(value);
    if (!parts || !inView || reduceMotion || !ref.current) return undefined;
    const [, prefix, digits, suffix] = parts;
    const node = ref.current;
    const controls = animate(0, Number(digits), {
      duration,
      ease: EASE_OUT,
      onUpdate: (latest) => {
        node.textContent = `${prefix}${Math.round(latest)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [value, inView, reduceMotion, duration]);

  if (!match) return value;
  const [, prefix, , suffix] = match;
  return (
    <>
      <span className="sr-only">{value}</span>
      <span ref={ref} aria-hidden="true">
        {reduceMotion ? value : `${prefix}0${suffix}`}
      </span>
    </>
  );
}

// Leans its content a little toward the cursor while the cursor is over it, and springs
// back when it leaves. Only with a mouse or trackpad (not on touch screens).
export function Magnetic({ strength = 0.3, className = 'inline-flex', children }) {
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const spring = { stiffness: 220, damping: 18, mass: 0.6 };
  const springX = useSpring(x, spring);
  const springY = useSpring(y, spring);

  function onPointerMove(event) {
    if (reduceMotion || event.pointerType !== 'mouse') return;
    const box = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - (box.left + box.width / 2)) * strength);
    y.set((event.clientY - (box.top + box.height / 2)) * strength);
  }

  function reset() {
    x.set(0);
    y.set(0);
  }

  return (
    <m.div className={className} style={{ x: springX, y: springY }} onPointerMove={onPointerMove} onPointerLeave={reset}>
      {children}
    </m.div>
  );
}
