import { existsSync, readFileSync } from 'node:fs';

const pages = [
  'index.html',
  'about.html',
  'rooms.html',
  'room-details.html',
  'amenities.html',
  'gallery.html',
  'explore-lucknow.html',
  'booking.html',
  'contact.html',
  'faq.html',
  'privacy-policy.html',
  '_not-found.html',
];

let failed = false;
for (const p of pages) {
  const f = `.next/server/app/${p}`;
  if (!existsSync(f)) {
    console.error(`Missing ${f}`);
    failed = true;
    continue;
  }
  const html = readFileSync(f, 'utf8');
  if (!html.includes('<title>') || !html.includes('name="description"')) {
    console.error(`Metadata missing in ${f}`);
    failed = true;
  }
}

if (failed) process.exit(1);
console.log(`Smoke test passed: ${pages.length} Next.js static pages verified.`);
