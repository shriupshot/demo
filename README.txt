ASHA AYURVEDA WEBSITE
Run with a local server (the shared header/footer load via fetch):
  python3 -m http.server 8000   then open http://localhost:8000
To publish: upload the whole folder to your hosting.

TO CHECK BEFORE GOING LIVE
- Home stats (15+ years, 1000+ patients, 95%) are PLACEHOLDERS. The live site's numbers did not load. Edit data-count in index.html.
- Logo: assets/img/logo/logo.svg is a stand-in. Replace with your real logo (same filename, or update the path in includes/).
- Demo images in assets/img/demo/ are placeholders: replace using the same file names.
- Certificate images load from ashaayurveda.org. Download them into assets/img/ to be independent.
- Booking form opens WhatsApp (+91 8072935175). Add a backend later if you want emails.
