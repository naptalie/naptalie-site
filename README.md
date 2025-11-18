# NATALIE PIERCE - BRUTALIST PORTFOLIO

A brutalist web design portfolio showcasing experience, skills, and contact information.

## Features

- **Brutalist Design**: Raw, functional, honest aesthetic
- **Responsive**: Mobile-friendly layout
- **Contact Form**: Integrated contact form with validation
- **Fast Loading**: No dependencies, pure HTML/CSS/JS
- **Print-Friendly**: Optimized for printing as resume

## Deployment to Cloudflare Pages

### Option 1: Deploy via Cloudflare Dashboard (Recommended)

1. **Create a GitHub repository** (if not already done)
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Brutalist portfolio site"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Connect to Cloudflare Pages**
   - Log in to [Cloudflare Dashboard](https://dash.cloudflare.com/)
   - Go to "Workers & Pages" → "Create application" → "Pages"
   - Connect your GitHub account
   - Select your repository
   - Configure build settings:
     - **Build command**: (leave empty - static site)
     - **Build output directory**: `/` (root directory)
     - **Root directory**: `/`
   - Click "Save and Deploy"

3. **Set up custom domain** (optional)
   - Go to your Pages project settings
   - Navigate to "Custom domains"
   - Add your custom domain
   - Follow DNS configuration instructions

### Option 2: Deploy via Wrangler CLI

1. **Install Wrangler**
   ```bash
   npm install -g wrangler
   ```

2. **Login to Cloudflare**
   ```bash
   wrangler login
   ```

3. **Deploy**
   ```bash
   wrangler pages deploy . --project-name=naptalie-portfolio
   ```

## Contact Form Setup

The contact form uses **Formspree** for handling submissions. To set it up:

1. Go to [Formspree.io](https://formspree.io/) and create a free account
2. Create a new form and get your form ID
3. Update the form action in `index.html`:
   ```html
   <form id="contact-form" action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
   ```
   Replace `YOUR_FORM_ID` with your actual Formspree form ID

### Alternative: Cloudflare Workers for Contact Form

If you prefer to handle forms without third-party services, you can use Cloudflare Workers:

1. Create a Worker script to handle form submissions
2. Send emails via a service like SendGrid, Mailgun, or AWS SES
3. Update the form action to point to your Worker endpoint

## File Structure

```
naptalie-site/
├── index.html          # Main HTML file
├── style.css           # Brutalist styling
├── script.js           # Form handling & interactions
└── README.md           # This file
```

## Local Development

Simply open `index.html` in your browser:

```bash
open index.html
```

Or run a local server:

```bash
# Python 3
python -m http.server 8000

# Node.js (with http-server)
npx http-server
```

Then visit `http://localhost:8000`

## Customization

- **Colors**: Edit CSS variables in `style.css` `:root` selector
- **Content**: Update sections in `index.html`
- **Typography**: Change font-family in `style.css`
- **Layout**: Modify grid/flexbox in `style.css`

## Performance

- **No dependencies**: Zero external libraries
- **Minimal CSS**: ~8KB uncompressed
- **Minimal JS**: ~2KB uncompressed
- **Fast load time**: < 50ms on Cloudflare's edge network

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## License

© 2025 Natalie Pierce. All rights reserved.
