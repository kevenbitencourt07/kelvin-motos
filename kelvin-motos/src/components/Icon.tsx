import type { ReactNode } from 'react';
import type { IconName } from '../data/services';

export default function Icon({
  name,
  className = 'h-5 w-5',
}: {
  name: IconName;
  className?: string;
}) {
  const paths: Record<IconName, ReactNode> = {
    arrow: <path d="M4 12h16M14 6l6 6-6 6" />,
    pin: <><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    wrench: <path d="m14 6 4 4 4-4a7 7 0 0 1-9 9l-7 7-4-4 7-7a7 7 0 0 1 9-9l-4 4Z" />,
    shield: <><path d="m12 2 9 4v6c0 6-9 10-9 10S3 18 3 12V6l9-4Z" /><path d="m8 12 3 3 5-6" /></>,
    engine: <><path d="M5 8h12l4 4v7H5V8ZM8 8V4h7M11 4v4M2 11v6M2 14h3M21 12h2M9 12h5v4H9z" /></>,
    oil: <><path d="m5 8 10-3 5 9v6H3V10l2-2Zm2-1L6 3h6l1 2M4 13h14" /><path d="M22 5s-3 3-3 5a3 3 0 0 0 5 0c0-2-2-5-2-5Z" /></>,
    wheel: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="3" /><path d="m12 3 2 6m7 3-6 2m-3 7-2-6m-7-3 6-2" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    menu: <path d="M4 6h16M4 12h16M4 18h16" />,
    bolt: <path d="m13 2-9 12h7l-1 8 10-12h-8l1-8Z" />,
    scan: <><path d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4" /><path d="M7 12h10M12 7v10" /></>,
    tune: <><path d="M4 7h9m4 0h3M4 17h3m4 0h9" /><circle cx="15" cy="7" r="2" /><circle cx="9" cy="17" r="2" /></>,
    parts: <><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" /><path d="m4.5 7.7 7.5 4.4 7.5-4.4M12 12v9" /></>,
  };

  return (
    <svg className={`${className} shrink-0`} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"
      strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}
