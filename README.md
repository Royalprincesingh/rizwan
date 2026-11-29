# Hotel Riwaaz Inn website

Premium responsive website for Hotel Riwaaz Inn, Lucknow built with Next.js 15, React 19, and Tailwind CSS.

## Commands

```bash
npm install
npm run dev      # Start development server on http://localhost:3000
npm run build    # Build optimized production bundle
npm start        # Start production server
npm test         # Run static smoke tests
npm run lint     # Run ESLint checks
```

Before production deployment, configure verified business details in `src/data/hotel.ts`.

## WhatsApp enquiries and media uploads

Set `RIWAAZ_ADMIN_PASSWORD` to a unique password of at least 16 characters in the server environment before opening /admin. Use HTTPS in production. No default admin password is included.

Optional: set `RIWAAZ_MEDIA_DIR` to a writable persistent directory outside the application release (e.g. /var/lib/riwaaz/media). Set `RIWAAZ_CMS_FILE` to the existing or migrated CMS JSON path; copy existing runtime data before changing this path. Back up both locations. Use a persistent Node.js server with one application instance; ephemeral/serverless filesystems and static export are not supported for uploads. Set reverse-proxy request body size to at least 9 MB.

Admin > Property Management: upload hotel cover/hero photo and change WhatsApp number. Room Management: replace room cover photo. Photos & Gallery: upload up to 20 photos per batch, replace and remove entries. Website Media Library: replace bundled assets under public/images and public/logo or restore originals; replaces all uses of the same path. JPG, PNG and WebP only, 8 MB per file. Uploaded files are retained when a reference is removed to avoid breaking shared images; periodically review storage.

Public booking is WhatsApp enquiry only, no payment or confirmed booking. Customer must press Send. Run `npm run test:whatsapp` and `npm run build`, then test both locations, admin login, uploads, image replacement and restart persistence before production rollout.

Local setup: copy `.env.example` to `.env.local` and set your own unique admin password (16+ characters). Restart Next.js after editing environment variables. `npm run test:runtime` is intended for an isolated local test server with disposable media storage and `RIWAAZ_ADMIN_PASSWORD` exported in the shell; it uploads a test image.

### Banner and upload troubleshooting

Use Admin > Website Media Library > Homepage Banner Management for the actual homepage desktop and mobile images. Property Management changes the individual hotel hero, not the main homepage banner. Mobile falls back to the desktop image. The uploader resizes large compatible photos (up to 40 MB source) to under 8 MB before sending. HEIC conversion requires browser decoding support; otherwise export to JPEG. Check the on-screen error if upload fails. Ensure the Node process can write both the media directory and CMS file, and proxy upload limit is at least 9 MB. The runtime test now temporarily replaces and restores a bundled hero asset; run only against a disposable local test server.
