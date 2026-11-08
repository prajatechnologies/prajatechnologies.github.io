# Praja Technologies — Website (HTML, CSS, JavaScript)

A static website for **Praja Technologies**, Nashik — *Engineering Intelligent Growth*.
It uses plain HTML, CSS and JavaScript, so there is no build step. It is ready for **GitHub Pages**.

```
index.html          Home
about.html          About Us
services.html       Services (all six, with anchors e.g. services.html#web-development)
founders.html       Our Team / Founders
internships.html    Internship & Training + application form (#apply)
contact.html        Contact form, phone, email, WhatsApp, map
404.html            Custom "page not found" (GitHub Pages uses it automatically)
assets/css/style.css
assets/js/main.js   animations, mobile menu, network background, form handling
assets/img/         favicon, social preview image, founders/ photos
sitemap.xml  robots.txt  .nojekyll
```

---

## 1. Publish on GitHub Pages

1. Create a new repository on GitHub, for example `praja-technologies`.
2. Upload **all files and folders** from this folder to the repository root. Include `.nojekyll`, which is a hidden file.
   - Website: **Add file → Upload files**, drag everything in, then **Commit**.
   - Or with Git:
     ```bash
     git init
     git add .
     git commit -m "Praja Technologies website"
     git branch -M main
     git remote add origin https://github.com/<your-username>/praja-technologies.git
     git push -u origin main
     ```
3. In the repository, go to **Settings → Pages → Build and deployment**:
   - Source: **Deploy from a branch**
   - Branch: **main**, folder **/ (root)** → **Save**
4. After about a minute the site is live at `https://<your-username>.github.io/praja-technologies/`.

### Custom domain (e.g. www.prajatechnologies.com)
1. In **Settings → Pages → Custom domain**, enter `www.prajatechnologies.com` and save. GitHub creates a `CNAME` file.
2. At your domain registrar, add a **CNAME** record: `www` → `<your-username>.github.io`.
   For the bare domain, also add **A** records for `@` pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`.
3. Once DNS is working, tick **Enforce HTTPS**.

---

## 2. Activate the forms (one-time, 1 minute)

GitHub Pages can't run a server. The contact and internship forms therefore use **[FormSubmit](https://formsubmit.co)**, a free service with no account and no API key.

1. After the site is live, submit the contact form once yourself.
2. FormSubmit emails an **activation link** to `infoprajatechnologies@gmail.com`. Click **Activate Form**.
3. From then on, every submission is emailed to you as a neat table. The visitor also receives an automatic thank-you email.

**Optional:** after activation, FormSubmit gives you a random string that replaces your email address. Paste it into `formEndpoint` at the top of `assets/js/main.js`, for example `https://formsubmit.co/ajax/abc123randomstring`. Your email then stays out of the page source.

The forms include validation and a hidden anti-spam field, and they show clear success or error messages. If sending ever fails, the visitor is asked to email you directly.

---

## 3. What to update

| What | Where |
|---|---|
| **Founder photos** | Add `rajani-pawar.jpg` and `prasanna-nikam.jpg` to `assets/img/founders/`. Use portrait 4:5, at least 800×1000 px, under 300 KB. Until you do, a monogram card is shown. |
| **Founder bios** | Search for the founder names in `index.html`, `about.html` and `founders.html`. The bios are drafts, so please review them. |
| **Social links** | In every page footer, find `data-social="linkedin"`, `"instagram"` and `"facebook"`, and paste your URLs into `href=""`. Empty links stay hidden. |
| **Domain** | If your domain isn't `www.prajatechnologies.com`, use find-and-replace across all files. This updates canonical links, sitemap.xml, robots.txt and the social preview image URL. |
| **Map address** | In `contact.html`, replace `Nashik,+Maharashtra,+India` in the map link with your full street address. |
| **WhatsApp number** | Search for `wa.me/917038323780` and change it if needed. |

Tip: VS Code's **Find in Folder** (Ctrl+Shift+F) lets you change text across all pages at once.

---

## 4. Test locally

Open `index.html` in a browser. For forms and smooth behaviour, use a small local server instead:

```bash
python -m http.server 8000
# then visit http://localhost:8000
```

---

## 5. Built in

- Fully responsive, with a mobile menu that closes with the Esc key.
- Animated network hero, scroll reveals, word-by-word heading reveals and card hover spotlights.
- Animations respect the visitor's "reduce motion" setting, and the hero animation pauses when off-screen.
- SEO: unique titles, descriptions and canonical links on every page, plus Open Graph tags, Organization schema, sitemap.xml and robots.txt.
- Accessibility: skip link, semantic landmarks, labelled form fields with announced errors and visible focus states.
- No frameworks or libraries. The only external resources are Google Fonts and the Google Map.

After going live, submit `https://<your-domain>/sitemap.xml` in Google Search Console.

© 2026 Praja Technologies. All Rights Reserved.
