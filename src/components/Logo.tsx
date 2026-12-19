/** The clinic's smile, redrawn cleanly from the sign on the wall. */
export function SmileMark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="96 116 318 134" className={className} aria-hidden="true" fill="currentColor">
      <path d="M163 152c0-18 8-29 19-29s19 12 19 29-4 25-15 25h-8c-11 0-15-9-15-25zM203 168c0-28 9-46 25-46s25 18 25 44c0 14-4 20-14 20h-22c-10 0-14-5-14-18zM257 166c0-26 9-44 25-44s25 18 25 46c0 13-4 18-14 18h-22c-10 0-14-6-14-20zM309 152c0-17 8-29 19-29s19 11 19 29c0 16-4 25-15 25h-8c-11 0-15-8-15-25z" />
      <path d="M109 160c42 59 92 85 146 85s104-26 146-85l-9-6c-40 54-86 77-137 77s-97-23-137-77z" />
      <path d="M102 168c5-10 12-16 22-19M408 168c-5-10-12-16-22-19" fill="none" stroke="currentColor" strokeWidth="6.5" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <SmileMark className={`h-7 w-auto shrink-0 sm:h-8 ${light ? 'text-white' : 'text-logo'}`} />
      <span className={`whitespace-nowrap leading-tight ${light ? 'text-white' : 'text-primary-900'}`}>
        <span className="block font-display text-lg font-semibold">Dr. Mayan&rsquo;s</span>
        <span className="block text-[0.8rem] font-medium">Aesthetic Dental Clinic</span>
      </span>
    </span>
  );
}
