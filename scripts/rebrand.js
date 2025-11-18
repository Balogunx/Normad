#!/usr/bin/env node
// Simple rebrand script for Finwise -> new app
// Usage: node scripts/rebrand.js

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function ask(question) {
  return new Promise((resolve) => rl.question(question, resolve));
}

async function run() {
  console.log('QR box rebrand helper — updates key data files');
  const name = (await ask('Project name (e.g. QR box): ')) || 'QR box';
  const tagline = (await ask('Tagline (short): ')) || '';
  const email = (await ask('Contact email (support@qrbox.app): ')) || 'support@qrbox.app';
  const phone = (await ask('Contact phone (+234): ')) || '+234';
  const heroImage = (await ask('Hero image filename from public/images (mockup-2.webp): ')) || 'mockup-2.webp';
  const removePricing = ((await ask('Remove pricing section? (yes) ')) || 'yes').toLowerCase();

  const projectUrl = `https://${name.toLowerCase().replace(/\s+/g, '')}.example/`;

  // siteDetails
  const siteDetailsPath = path.join(__dirname, '..', 'src', 'data', 'siteDetails.ts');
  // Build the file using plain strings so we don't accidentally interpolate the
  // `${process.env.BASE_PATH...}` expression here — we want that exact template
  // to exist in the generated TypeScript file so Next can read BASE_PATH at runtime.
  const siteDetailsContent =
    "export const siteDetails = {\n" +
    "    siteName: '" + name + "',\n" +
    "    siteUrl: '" + projectUrl + "',\n" +
    "    metadata: {\n" +
    "        title: '" + name + " — " + (tagline || 'Simple, secure mobile QR tools') + "',\n" +
    "        description: '" + (tagline || 'Generate and scan QR codes with privacy-first defaults.') + "',\n" +
    "    },\n" +
    "    language: 'en-us',\n" +
    "    locale: 'en-US',\n" +
    "    siteLogo: `${process.env.BASE_PATH || ''}/images/logo.svg`,\n" +
    "    googleAnalyticsId: '',\n" +
    "}\n";

  try {
    fs.writeFileSync(siteDetailsPath, siteDetailsContent, 'utf8');
    console.log('Updated', siteDetailsPath);
  } catch (err) {
    console.error('Failed to write', siteDetailsPath, err);
  }

  // hero
  const heroPath = path.join(__dirname, '..', 'src', 'data', 'hero.ts');
  const heroContent = `export const heroDetails = {
    heading: '${name} — ${tagline || 'Generate & Scan QR codes'}',
    subheading: '${tagline || 'Generate and scan QR codes on the go — simple, secure, and offline-ready.'}',
    centerImageSrc: '/images/${heroImage}',
}
`;
  fs.writeFileSync(heroPath, heroContent, 'utf8');
  console.log('Updated', heroPath);

  // footer
  const footerPath = path.join(__dirname, '..', 'src', 'data', 'footer.ts');
  const footerContent = `import { IMenuItem, ISocials } from "@/types";

export const footerDetails: {
    subheading: string;
    quickLinks: IMenuItem[];
    email: string;
    telephone: string;
    socials: ISocials;
} = {
    subheading: "Create and scan QR codes quickly and securely with ${name}.",
    quickLinks: [
        {
            text: "Features",
            url: "#features"
        },
        {
            text: "About",
            url: "/about"
        },
        {
            text: "Contact",
            url: "/contact"
        },
        {
            text: "Privacy",
            url: "/privacy"
        },
        {
            text: "Testimonials",
            url: "#testimonials"
        }
    ],
    email: '${email}',
    telephone: '${phone}',
    socials: {
        twitter: 'https://twitter.com/Twitter',
        facebook: 'https://facebook.com',
        linkedin: 'https://www.linkedin.com',
        instagram: 'https://www.instagram.com',
    }
}
`;
  fs.writeFileSync(footerPath, footerContent, 'utf8');
  console.log('Updated', footerPath);

  // menuItems
  const menuPath = path.join(__dirname, '..', 'src', 'data', 'menuItems.ts');
  const menuContent = `import { IMenuItem } from "@/types";

export const menuItems: IMenuItem[] = [
    {
        text: "Features",
        url: "#features"
    },
    {
        text: "About",
        url: "/about"
    },
    {
        text: "Contact",
        url: "/contact"
    },
    {
        text: "Privacy",
        url: "/privacy"
    },
    {
        text: "Testimonials",
        url: "#testimonials"
    }
];
`;
  fs.writeFileSync(menuPath, menuContent, 'utf8');
  console.log('Updated', menuPath);

  // optionally remove pricing usage from homepage
  const pagePath = path.join(__dirname, '..', 'src', 'app', 'page.tsx');
  let pageSrc = fs.readFileSync(pagePath, 'utf8');
  if (removePricing === 'yes') {
    // match id="pricing" or id='pricing' and be tolerant about whitespace/newlines
    pageSrc = pageSrc.replace(/\n\s*<Section[\s\S]*?id=(?:\"|\')pricing(?:\"|\')[\s\S]*?<\/Section>\n/, '\n');
    try {
      fs.writeFileSync(pagePath, pageSrc, 'utf8');
      console.log('Removed pricing section from', pagePath);
    } catch (err) {
      console.error('Failed to update', pagePath, err);
    }
  }

  rl.close();
  console.log('Rebrand complete. Run `npm run dev` to preview.');
}

run().catch((e) => {
  console.error(e);
  rl.close();
  process.exit(1);
});
