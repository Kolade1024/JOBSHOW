/** @type {import('tailwindcss').Config} */
const ease = {
  out: 'cubic-bezier(0.25, 1, 0.5, 1)',
  in: 'cubic-bezier(0.4, 0, 1, 1)',
};

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  // Hover styles only apply on devices that can actually hover (no sticky hover on touch).
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', '"Segoe UI"', 'sans-serif'],
        display: ['"Inter Tight"', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        logo: ['Oswald', 'sans-serif'],
      },
      colors: {
        canvas: '#FAFAF8',
        surface: '#FFFFFF',
        subtle: '#F4F3F0',
        ink: {
          DEFAULT: '#111110',
          2: '#5E5D59', // secondary text, 6.3:1 on canvas
          3: '#8F8D88', // placeholders and decorative text only
        },
        line: {
          DEFAULT: 'rgb(17 17 16 / 0.08)',
          strong: 'rgb(17 17 16 / 0.14)',
          input: '#CFCDC8',
        },
        accent: {
          DEFAULT: '#E86124', // brand orange: fills, meters, focus
          hover: '#D4541A',
          ink: '#B5450F', // orange text, 5.5:1 on white
          soft: '#FDEEE6',
        },
        success: { DEFAULT: '#157347', soft: '#E7F4EC' },
        danger: { DEFAULT: '#C2321F', soft: '#FCEBE8' },
      },
      boxShadow: {
        card: '0 0 0 1px rgb(17 17 16 / 0.06), 0 1px 2px rgb(17 17 16 / 0.04)',
        raised:
          '0 0 0 1px rgb(17 17 16 / 0.06), 0 1px 2px rgb(17 17 16 / 0.04), 0 6px 16px -4px rgb(17 17 16 / 0.08)',
        pop: '0 0 0 1px rgb(17 17 16 / 0.07), 0 4px 8px -2px rgb(17 17 16 / 0.06), 0 18px 40px -8px rgb(17 17 16 / 0.18)',
        control: '0 0 0 1px rgb(17 17 16 / 0.12), 0 1px 2px rgb(17 17 16 / 0.05)',
        'control-hover': '0 0 0 1px rgb(17 17 16 / 0.2), 0 1px 2px rgb(17 17 16 / 0.06)',
        frame: '0 0 0 1px rgb(17 17 16 / 0.06), 0 24px 60px -16px rgb(17 17 16 / 0.18), 0 4px 16px -4px rgb(17 17 16 / 0.06)',
      },
      transitionTimingFunction: {
        out: ease.out,
      },
      keyframes: {
        'fade-in': { from: { opacity: '0' }, to: { opacity: '1' } },
        'fade-out': { from: { opacity: '1' }, to: { opacity: '0' } },
        'page-in': {
          from: { opacity: '0', transform: 'translateY(4px)' },
          to: { opacity: '1', transform: 'none' },
        },
        'pop-in': {
          from: { opacity: '0', transform: 'translateY(-4px) scale(0.98)' },
          to: { opacity: '1', transform: 'none' },
        },
        'pop-out': {
          from: { opacity: '1', transform: 'none' },
          to: { opacity: '0', transform: 'translateY(-4px) scale(0.98)' },
        },
        'dialog-in': {
          from: { opacity: '0', transform: 'translateY(8px) scale(0.98)' },
          to: { opacity: '1', transform: 'none' },
        },
        'dialog-out': {
          from: { opacity: '1', transform: 'none' },
          to: { opacity: '0', transform: 'translateY(8px) scale(0.98)' },
        },
        'toast-in': {
          from: { opacity: '0', transform: 'translateY(8px) scale(0.97)' },
          to: { opacity: '1', transform: 'none' },
        },
        'toast-out': {
          from: { opacity: '1', transform: 'none' },
          to: { opacity: '0', transform: 'scale(0.97)' },
        },
        'item-in': {
          from: { opacity: '0', transform: 'translateY(-4px)' },
          to: { opacity: '1', transform: 'none' },
        },
        'float-in': {
          from: { opacity: '0', transform: 'translateY(12px) scale(0.96)' },
          to: { opacity: '1', transform: 'none' },
        },
        draw: { to: { strokeDashoffset: '0' } },
        'step-in': {
          from: { opacity: '0', transform: 'translateX(8px)' },
          to: { opacity: '1', transform: 'none' },
        },
      },
      animation: {
        'fade-in': `fade-in 160ms ${ease.out} both`,
        'fade-out': `fade-out 140ms ${ease.in} both`,
        'page-in': `page-in 240ms ${ease.out} both`,
        'pop-in': `pop-in 160ms ${ease.out} both`,
        'pop-out': `pop-out 120ms ${ease.in} both`,
        'dialog-in': `dialog-in 200ms ${ease.out} both`,
        'dialog-out': `dialog-out 140ms ${ease.in} both`,
        'toast-in': `toast-in 220ms ${ease.out} both`,
        'toast-out': `toast-out 140ms ${ease.in} both`,
        'item-in': `item-in 220ms ${ease.out} both`,
        'float-in': `float-in 520ms ${ease.out} both`,
        draw: `draw 700ms ${ease.out} forwards`,
        'step-in': `step-in 220ms ${ease.out} both`,
      },
    },
  },
  plugins: [],
};
