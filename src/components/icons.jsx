/**
 * One outline icon set, drawn on a 24px grid. Icons inherit color via currentColor
 * and take state (hover, active, disabled) from CSS. Stroke 1.75 matches 500-weight text.
 */
function Icon({ children, className = '', strokeWidth = 1.75, ...rest }) {
  const sized = /(^|\s)size-/.test(className) ? className : `size-4 ${className}`;
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={`shrink-0 ${sized}`}
      {...rest}
    >
      {children}
    </svg>
  );
}

const make = (paths) => {
  const C = (props) => <Icon {...props}>{paths}</Icon>;
  return C;
};

export const ArrowRight = make(<path d="M5 12h14M13 6l6 6-6 6" />);
export const ArrowLeft = make(<path d="M19 12H5M11 18l-6-6 6-6" />);
export const ArrowUpRight = make(<path d="M7 17 17 7M8 7h9v9" />);
export const Check = make(<path d="m5 12.5 4.5 4.5L19 7.5" />);
export const ChevronDown = make(<path d="m6 9 6 6 6-6" />);
export const ChevronUpDown = make(<path d="m8 9 4-4 4 4M8 15l4 4 4-4" />);
export const Close = make(<path d="M18 6 6 18M6 6l12 12" />);
export const MenuIcon = make(<path d="M4 7h16M4 12h16M4 17h16" />);
export const Search = make(
  <>
    <circle cx="11" cy="11" r="6.5" />
    <path d="m20 20-3.9-3.9" />
  </>,
);
export const Plus = make(<path d="M12 5v14M5 12h14" />);
export const Calendar = make(
  <>
    <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
    <path d="M3.5 10h17M8 3v4M16 3v4" />
  </>,
);
export const FilePlus = make(
  <>
    <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
    <path d="M14 3v5h5M12 11.5v6M9 14.5h6" />
  </>,
);
export const FileText = make(
  <>
    <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
    <path d="M14 3v5h5M9 13h6M9 17h4" />
  </>,
);
export const Users = make(
  <>
    <circle cx="9" cy="8" r="3.5" />
    <path d="M2.5 20c.6-3.4 3.3-5.5 6.5-5.5s5.9 2.1 6.5 5.5M16 4.8a3.5 3.5 0 0 1 0 6.4M18 14.8c1.9.7 3.2 2.6 3.5 5.2" />
  </>,
);
export const UserPlus = make(
  <>
    <circle cx="10" cy="8" r="3.5" />
    <path d="M3.5 20c.6-3.4 3.3-5.5 6.5-5.5 1.4 0 2.7.4 3.8 1.1M19 14v6M16 17h6" />
  </>,
);
export const LayoutPanel = make(
  <>
    <rect x="3.5" y="4" width="17" height="16" rx="2.5" />
    <path d="M9.5 4v16M9.5 10h11" />
  </>,
);
export const Inbox = make(
  <>
    <path d="M3.5 13.5 6 5.8A2 2 0 0 1 7.9 4.5h8.2a2 2 0 0 1 1.9 1.3l2.5 7.7V18a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z" />
    <path d="M3.5 13.5H8l1.5 2.5h5l1.5-2.5h4.5" />
  </>,
);
export const Message = make(<path d="M20.5 12a8 8 0 0 1-11.8 7L4 20l1.1-4.2A8 8 0 1 1 20.5 12z" />);
export const Lock = make(
  <>
    <rect x="4.5" y="10.5" width="15" height="10" rx="2.5" />
    <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
  </>,
);
export const Shield = make(
  <>
    <path d="M12 3 4.5 6v5.5c0 4.6 3.1 8.2 7.5 9.5 4.4-1.3 7.5-4.9 7.5-9.5V6z" />
    <path d="m9 12 2.2 2.2L15.5 10" />
  </>,
);
export const Clock = make(
  <>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </>,
);
export const Target = make(
  <>
    <circle cx="12" cy="12" r="8.5" />
    <circle cx="12" cy="12" r="4.5" />
    <circle cx="12" cy="12" r="0.75" fill="currentColor" />
  </>,
);
export const CheckCircle = make(
  <>
    <circle cx="12" cy="12" r="8.5" />
    <path d="m8.5 12.3 2.4 2.4 4.6-4.9" />
  </>,
);
export const AlertCircle = make(
  <>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5v5M12 16v.5" />
  </>,
);
export const Undo = make(<path d="M9 14 4 9l5-5M4 9h10.5a5.5 5.5 0 0 1 0 11H11" />);
export const Briefcase = make(
  <>
    <rect x="3.5" y="7" width="17" height="13" rx="2.5" />
    <path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3.5 12.5h17" />
  </>,
);
export const Sparkle = make(<path d="M12 3.5 13.9 10l6.6 2-6.6 2-1.9 6.5-1.9-6.5-6.6-2 6.6-2z" />);

/* --- Added for the content pages --- */
export const MapPin = make(
  <>
    <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" />
    <circle cx="12" cy="10" r="2.3" />
  </>,
);
export const Phone = make(
  <path d="M5 4h3.2l1.6 4-2 1.3a10.5 10.5 0 0 0 4.9 4.9l1.3-2 4 1.6V17a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z" />,
);
export const Mail = make(
  <>
    <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
    <path d="m4 7 8 6 8-6" />
  </>,
);
export const Compass = make(
  <>
    <circle cx="12" cy="12" r="8.5" />
    <path d="m15.5 8.5-2 5-5 2 2-5z" />
  </>,
);
export const GraduationCap = make(
  <>
    <path d="M2.5 9.5 12 5l9.5 4.5L12 14z" />
    <path d="M6.5 11.5V16c1.5 1.5 3.5 2.2 5.5 2.2s4-.7 5.5-2.2v-4.5M21.5 9.5v5" />
  </>,
);
export const Mic = make(
  <>
    <rect x="9" y="3.5" width="6" height="11" rx="3" />
    <path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v2.5" />
  </>,
);
export const ClipboardCheck = make(
  <>
    <rect x="5" y="4.5" width="14" height="16" rx="2.5" />
    <path d="M9 4.5V3.5h6v1M9 13l2 2 4-4" />
  </>,
);
export const Play = make(<path d="M8 5.5v13l10.5-6.5z" />);
export const Video = make(
  <>
    <rect x="3" y="6.5" width="12.5" height="11" rx="2.5" />
    <path d="m15.5 10.5 5.5-3v9l-5.5-3" />
  </>,
);
export const BookOpen = make(
  <path d="M12 6.5C10 5 7.5 4.5 3.5 4.5v14c4 0 6.5.5 8.5 2 2-1.5 4.5-2 8.5-2v-14c-4 0-6.5.5-8.5 2zM12 6.5v14" />,
);
export const Globe = make(
  <>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M3.5 12h17M12 3.5c2.3 2.4 3.4 5.2 3.4 8.5s-1.1 6.1-3.4 8.5c-2.3-2.4-3.4-5.2-3.4-8.5S9.7 5.9 12 3.5z" />
  </>,
);
export const Quote = make(<path d="M9.5 7H6a2 2 0 0 0-2 2v3.5h4.5V17M20 7h-3.5a2 2 0 0 0-2 2v3.5H19V17" />);

/* Social brand marks (filled). */
function Brand({ d, className = 'size-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" className={`shrink-0 ${className}`}>
      <path d={d} />
    </svg>
  );
}
export const SOCIAL_ICONS = {
  linkedin: (p) => (
    <Brand {...p} d="M4.98 3.5a2.48 2.48 0 1 1 0 4.96 2.48 2.48 0 0 1 0-4.96zM3 9.75h3.96V21H3zM9.5 9.75h3.8v1.54h.05c.53-1 1.82-2.05 3.75-2.05 4 0 4.74 2.64 4.74 6.07V21h-3.95v-5.06c0-1.2-.02-2.76-1.68-2.76-1.69 0-1.95 1.32-1.95 2.67V21H9.5z" />
  ),
  instagram: ({ className = 'size-4' } = {}) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" focusable="false" className={`shrink-0 ${className}`}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  ),
  x: (p) => (
    <Brand {...p} d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.78zm-1.08 16.17h1.7L7.4 4.74H5.58z" />
  ),
  tiktok: (p) => (
    <Brand {...p} d="M16.6 3c.32 2.13 1.65 3.5 3.9 3.65v2.9a7.1 7.1 0 0 1-3.86-1.13v5.94c0 3.6-2.62 5.64-5.48 5.64A5.4 5.4 0 0 1 5.6 14.6c0-3.47 3.05-5.85 6.48-5.35v3a2.42 2.42 0 0 0-3.47 2.29c0 1.4 1.06 2.43 2.48 2.43 1.6 0 2.54-1.07 2.54-2.86V3z" />
  ),
};
