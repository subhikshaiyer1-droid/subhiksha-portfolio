# Subhiksha Iyer — Personal Portfolio

A Pinterest-inspired editorial portfolio built for **Subhiksha Iyer** (Computer Engineering student at SIES Graduate School of Technology & aspiring Data Analyst).

## Tech Stack

- **React 19** + **Vite 6**
- **Tailwind CSS v4**
- **Framer Motion**
- **Lucide React**

## Customization

1. **Profile Photograph**: Replace `public/images/profile.jpg` with your own portrait image (recommended 4:5 aspect ratio).
2. **Resume PDF**: Add your PDF resume at `public/resume.pdf`. The site automatically detects it at build/dev time and activates direct PDF downloads.
3. **Contact Email**: Update `PROFILE.email` in `src/data/portfolioData.js` from the placeholder email to your preferred address.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

This project includes `.github/workflows/deploy.yml` configured for GitHub Actions and automatic subpath resolution:

1. Initialize Git and push to a GitHub repository on the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio release"
   git branch -M main
   git remote add origin https://github.com/subhikshaiyer1-droid/<your-repo-name>.git
   git push -u origin main
   ```
2. On GitHub, open **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
3. Every push to `main` automatically builds and deploys the site.
