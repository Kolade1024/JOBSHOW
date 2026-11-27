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
