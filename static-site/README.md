# Divyansh AI Labs — Static Website

Pure **HTML5 + CSS3 + Vanilla JavaScript** build. No frameworks, no build step.
Ready to upload to Hostinger (or any static host).

## Folder structure
```
/
  index.html         Home
  about.html         About Us
  products.html      Courses (23+ courses, with live search)
  gallery.html       Gallery
  testimonials.html  Testimonials (slider + grid)
  contact.html       Contact (form + map)
  css/
    style.css        Main styles (navy + gold theme)
    responsive.css   Mobile / tablet breakpoints
    animations.css   Hero reveal, marquee, float, scroll cue
  js/
    data.js          All content (courses, testimonials, gallery, etc.)
    script.js        Header/footer inject, nav, counters, FAQ, search, forms
    slider.js        Testimonial slider
```

## How to deploy on Hostinger
1. Log in to Hostinger → **hPanel** → **File Manager**.
2. Open the **public_html** folder.
3. Upload ALL files/folders from this folder (index.html, about.html, css/, js/, ...).
4. Visit your domain — done.

(Or use FTP: upload the whole folder contents into `public_html`.)

## Notes
- **Fonts / Icons / Animations** load from CDN (Google Fonts, Font Awesome 6, AOS).
  An internet connection is required for these. To self-host, download them and
  update the `<link>`/`<script>` URLs in the HTML `<head>`.
- **Images** are hosted on Unsplash/Pexels + your logo. To fully self-host,
  download them into an `images/` folder and update URLs in `js/data.js`.
- **Contact & Newsletter forms are client-side only** (validation + success message).
  Static hosting cannot store submissions. To receive messages, either:
  - Use a form service like **Formspree** / **Web3Forms** (change the `<form>` action), or
  - Use the WhatsApp / email buttons already provided.
- To edit content (courses, testimonials, contact details), just edit **js/data.js**.

## Contact details in use
- Phone: +91 7387385073
- Email: contact@divyanshailabc.com
- Address: 7/1, Sector No 29, Shreyash Chaitanya Park, Dharmaraj Chowk, Ravet, Pune 411033
