# Dr. Mayan's Aesthetic Dental Clinic: concept demo

A website concept, not the clinic's official site. It asks search engines not to list it.

**Live preview:** https://boventuree.github.io/dr-mayans-dental-clinic/

- Run it: `npm install`, then `npm run dev`
- Build it: `npm run build` (output in `dist/`)
- Change text, phone numbers, doctors or treatments: `src/data/clinic.ts`
- Every push to `main` updates the live preview
- `npm run photos` recreates the web photos. It needs the full-size originals, which are not in this repository.

## Before it becomes the official site

1. The clinic approves the use of its name, logo and photos.
2. The clinic checks every item tagged "To confirm", plus the phone numbers, hours and PIN code.
3. Replace the portrait placeholder in `DoctorCard` (`src/components/ui.tsx`).
4. Remove the demo notices in `src/components/Page.tsx`, the `noindex` line in `index.html` and the block in `public/robots.txt`.
