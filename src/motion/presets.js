export const EASE_PREMIUM = [0.2, 0.8, 0.2, 1];

export const viewportOnce = { once: true, amount: 0.18, margin: '0px 0px -10% 0px' };

export const fadeUpItem = (delay = 0) => ({
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: EASE_PREMIUM, delay },
  },
});

export const fadeUpContainer = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

export const hoverCard = {
  y: -6,
  scale: 1.02,
  transition: { duration: 0.18, ease: EASE_PREMIUM },
};

export const hoverTile = {
  y: -4,
  scale: 1.015,
  transition: { duration: 0.18, ease: EASE_PREMIUM },
};
