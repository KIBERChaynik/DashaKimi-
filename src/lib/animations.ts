import type { Variants } from 'framer-motion';

// Easing functions as tuples
export const easeOutExpo: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const easeInOutSine: [number, number, number, number] = [0.37, 0, 0.63, 1];

// Duration constants (in seconds)
export const duration = {
  fast: 0.3,
  normal: 0.6,
  slow: 1,
};

// Stagger delays
export const stagger = {
  fast: 0.05,
  normal: 0.1,
  slow: 0.15,
};

// Fade in from bottom
export const fadeInUp: Variants = {
  hidden: { 
    opacity: 0, 
    y: 40 
  },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { 
      duration: duration.normal, 
      ease: easeOutExpo 
    }
  },
};

// Fade in from bottom with custom delay
export const fadeInUpDelayed = (delay: number): Variants => ({
  hidden: { 
    opacity: 0, 
    y: 40 
  },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { 
      duration: duration.normal, 
      ease: easeOutExpo,
      delay 
    }
  },
});

// Simple fade in
export const fadeIn: Variants = {
  hidden: { 
    opacity: 0 
  },
  visible: { 
    opacity: 1,
    transition: { 
      duration: duration.normal 
    }
  },
};

// Scale in
export const scaleIn: Variants = {
  hidden: { 
    opacity: 0, 
    scale: 0.95 
  },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { 
      duration: duration.slow, 
      ease: easeOutExpo 
    }
  },
};

// Slide in from left
export const slideInLeft: Variants = {
  hidden: { 
    opacity: 0, 
    x: -60 
  },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { 
      duration: duration.normal, 
      ease: easeOutExpo 
    }
  },
};

// Slide in from right
export const slideInRight: Variants = {
  hidden: { 
    opacity: 0, 
    x: 60 
  },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { 
      duration: duration.normal, 
      ease: easeOutExpo 
    }
  },
};

// Stagger container
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: stagger.normal,
      delayChildren: 0.2,
    },
  },
};

// Stagger container with custom stagger
export const staggerContainerCustom = (staggerValue: number, delayChildren = 0.2): Variants => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: staggerValue,
      delayChildren,
    },
  },
});

// Card hover animation
export const cardHover = {
  rest: { 
    y: 0, 
    boxShadow: '0 10px 40px -10px rgba(0, 0, 0, 0.08)' 
  },
  hover: { 
    y: -8, 
    boxShadow: '0 20px 50px -10px rgba(0, 0, 0, 0.15)',
    transition: { 
      duration: 0.4, 
      ease: easeOutExpo 
    }
  },
};

// Image zoom on hover
export const imageZoom = {
  rest: { scale: 1 },
  hover: { 
    scale: 1.05,
    transition: { 
      duration: 0.5, 
      ease: easeOutExpo 
    }
  },
};

// Floating animation for decorative elements
export const floatingAnimation = {
  animate: {
    y: [0, -20, 0],
    scale: [1, 1.05, 1],
    transition: {
      duration: 6,
      ease: 'easeInOut',
      repeat: Infinity,
    },
  },
};
