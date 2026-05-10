# Ashran IT Solutions — Website

**বাংলাদেশের সেরা ই-কমার্স আইটি সলিউশন ওয়েবসাইট**

## Tech Stack
- **Frontend**: React 18 + Vite
- **Styling**: Pure CSS (CSS Variables, no framework)
- **Fonts**: Hind Siliguri (Bangla) + Exo 2 (Display)
- **Backend**: Vercel Serverless Functions (Node.js)
- **Deployment**: Vercel

---

## Project Structure

```
ashran-it-solutions/
├── api/                    ← Vercel Serverless Functions (backend)
│   ├── contact.js          ← Contact form handler
│   └── services.js         ← Services data API
├── public/
│   └── logo.png            ← Ashran logo
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   └── Footer.jsx
│   ├── sections/
│   │   ├── Hero.jsx        ← Isometric e-commerce illustration
│   │   ├── Services.jsx    ← 6 core services
│   │   ├── Process.jsx     ← 5-step process
│   │   ├── WhyUs.jsx       ← Stats + testimonials
│   │   ├── Training.jsx    ← Coming soon academy
│   │   └── Contact.jsx     ← Form with API
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css           ← Design system
├── index.html
├── vite.config.js
├── vercel.json             ← Vercel config
└── package.json
```

---

## Local Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

---

## Deploy to Vercel

### Option 1: Vercel CLI (Recommended)
```bash
npm install -g vercel
vercel login
vercel --prod
```

### Option 2: GitHub + Vercel Dashboard
1. Push this folder to a GitHub repo
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your GitHub repo
4. Framework: **Vite**
5. Build Command: `npm run build`
6. Output Directory: `dist`
7. Click Deploy ✓

---

## Environment Variables (for production)

Add these in Vercel Dashboard → Settings → Environment Variables:

```
RESEND_API_KEY=your_resend_key       # For email sending (resend.com)
CONTACT_EMAIL=info@ashranit.com      # Where to receive form submissions
```

### Setting up email (Resend.com - free 3000 emails/month)
1. Sign up at resend.com
2. Add & verify your domain
3. Get API key
4. Update `api/contact.js`:

```js
import { Resend } from 'resend';
const resend = new Resend(process.env.RESEND_API_KEY);

await resend.emails.send({
  from: 'Ashran IT Solutions <noreply@ashranit.com>',
  to: process.env.CONTACT_EMAIL,
  subject: `নতুন যোগাযোগ: ${name}`,
  html: `<p>নাম: ${name}</p><p>ফোন: ${phone}</p><p>বার্তা: ${message}</p>`,
});
```

---

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/contact` | POST | Contact form submission |
| `/api/services` | GET | List all services |

---

## Customization

### Update contact info
Edit `src/sections/Contact.jsx` → contact cards section

### Update WhatsApp number
Edit `src/sections/Contact.jsx` → WhatsApp link

### Add real testimonials
Edit `src/sections/WhyUs.jsx` → `testimonials` array

### Change colors
Edit `src/index.css` → `:root` CSS variables

---

## Sections

1. **Hero** — Isometric SVG e-commerce illustration, stats, CTAs
2. **Services** — 6 services with tags + coming-soon training badge
3. **Process** — 5-step horizontal timeline
4. **Why Us** — Stats grid + 3 testimonials + partner logos
5. **Training** — Coming soon academy with email waitlist
6. **Contact** — Full form with Vercel API integration + WhatsApp

---

Built with ❤️ for Bangladeshi entrepreneurs
