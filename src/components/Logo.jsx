import { Link } from 'react-router-dom';
import { ROUTES } from '../lib/navigation';

export function SparkleMark({ className = 'size-3.5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2L13.6 7.4L19 9L13.6 10.6L12 16L10.4 10.6L5 9L10.4 7.4L12 2Z" />
      <path d="M18.5 14L19.2 16.3L21.5 17L19.2 17.7L18.5 20L17.8 17.7L15.5 17L17.8 16.3L18.5 14Z" opacity="0.85" />
      <path d="M6.5 15L7 16.5L8.5 17L7 17.5L6.5 19L6 17.5L4.5 17L6 16.5L6.5 15Z" opacity="0.75" />
    </svg>
  );
}

export function SingleSparkle({ className = 'size-2.5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13 2L14.8 8.2L21 10L14.8 11.8L13 18L11.2 11.8L5 10L11.2 8.2L13 2Z" />
    </svg>
  );
}

/** Brand lockup. Always links home. */
export default function Logo({ size = 'md', onClick }) {
  const big = size === 'md';
  return (
    <Link
      to={ROUTES.home}
      onClick={onClick}
      aria-label="JOBSHOW home"
      className="group inline-flex items-center gap-2 rounded-md"
    >
      <span
        className={`inline-flex items-center justify-center rounded-md bg-accent text-white transition-transform duration-300 ease-out group-hover:rotate-[8deg] ${
          big ? 'size-6' : 'size-5'
        }`}
      >
        <SparkleMark className={big ? 'size-3.5' : 'size-3'} />
      </span>
      <span className={`font-logo font-bold uppercase leading-none tracking-tight text-ink ${big ? 'text-[20px]' : 'text-[17px]'}`}>
        JOBSHOW
      </span>
    </Link>
  );
}
