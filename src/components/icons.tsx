import type { ReactNode } from 'react';
import { Armchair, Accessibility, MapPin, MessageCircle } from 'lucide-react';
import type { IconName } from '@/data/clinic';

const TOOTH =
  'M12 5.2C10.6 4 9 3.4 7.4 3.6 4.9 3.9 3.5 6 3.7 8.7c.2 2.3 1.2 3.6 1.6 6 .4 2.6.6 6 2.3 6.1 1.8.1 1.6-5.3 4.4-5.3s2.6 5.4 4.4 5.3c1.7-.1 1.9-3.5 2.3-6.1.4-2.4 1.4-3.7 1.6-6C20.5 6 19.1 3.9 16.6 3.6 15 3.4 13.4 4 12 5.2Z';

/** One matching set: the same tooth outline, with one detail per treatment. */
const marks: Record<IconName, ReactNode> = {
  tooth: <path d={TOOTH} />,
  braces: (
    <>
      <path d={TOOTH} />
      <path d="M1 10h8M15 10h8M9 7.6h6v4.8H9z" />
    </>
  ),
  aligners: (
    <>
      <path d={TOOTH} transform="translate(3 4) scale(.75)" />
      <path d="M1.5 13V8.5c0-4 2.6-7 6.3-7 1.7 0 2.8.7 4.2.7s2.5-.7 4.2-.7c3.7 0 6.3 3 6.3 7V13" />
    </>
  ),
  implant: (
    <path d="M6.200 8.800C5.400 5.500 6.700 2.500 9.200 2.500c1.100 0 1.800.5 2.800.5s1.700-.5 2.800-.5c2.500 0 3.800 3 3 6.300-.3 1.300-1.100 2-2.300 2h-7c-1.200 0-2-.7-2.300-2ZM9.500 10.800v5.700l2.500 5 2.500-5v-5.700M8.300 14.300l7.400-1M8.700 17.500l6.600-1" />
  ),
  makeover: (
    <>
      <path d={TOOTH} transform="translate(0 4.500) scale(.8)" />
      <path d="M20 1.500c.3 1.900 1 2.600 2.900 2.900-1.900.3-2.600 1-2.900 2.900-.3-1.900-1-2.600-2.900-2.900 1.900-.3 2.600-1 2.900-2.900Z" />
    </>
  ),
  canal: (
    <>
      <path d={TOOTH} />
      <path d="M12 8v3M12 11c-2.600 0-3.800 2-4.200 5.500M12 11c2.600 0 3.800 2 4.200 5.500" />
    </>
  ),
  gums: (
    <>
      <path d={TOOTH} transform="translate(2.400 0) scale(.8)" />
      <path d="M1.500 12.500c1.600-1.500 3.200-1.500 4.600 0M17.900 12.500c1.400-1.500 3-1.500 4.600 0M1.500 21.500h21" />
    </>
  ),
  filling: (
    <>
      <path d={TOOTH} />
      <circle cx="12" cy="9.500" r="2" fill="currentColor" />
    </>
  ),
  crown: (
    <>
      <path d="M4.500 13 3.500 4.500 8.500 8 12 3l3.500 5 5-3.500-1 8.500Z" />
      <path d="M5.500 16.500c.3 3 1 4.500 2.200 4.500 1.700 0 1.500-3 4.300-3s2.600 3 4.300 3c1.200 0 1.900-1.500 2.200-4.500" />
    </>
  ),
  whitening: (
    <>
      <path d={TOOTH} transform="translate(2.400 4.500) scale(.8)" />
      <path d="M12 1v3M4.500 3l1.700 2M19.500 3l-1.700 2" />
    </>
  ),
  extraction: (
    <>
      <path d={TOOTH} transform="translate(2.400 5) scale(.8)" />
      <path d="M12 5.500V1M9.500 3 12 1l2.500 2" />
    </>
  ),
  child: (
    <>
      <path d={TOOTH} />
      <path d="M9 8.500v.6M15 8.500v.6M9.200 11.500c1.600 1.500 4 1.500 5.600 0" />
    </>
  ),
};

export function TreatmentIcon({ name }: { name: IconName }) {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {marks[name]}
    </svg>
  );
}

export const arrivalIcons = { ramp: Accessibility, sofa: Armchair, map: MapPin, message: MessageCircle };
