NELBET AGROVET WEBSITE
======================

BEFORE YOU UPLOAD
1. Copy your own images into the assets folder (keep these exact names):
     assets/logo.jpg          (720 x 720)
     assets/shop-front.jpg    (405 x 326)
   assets/og-image.jpg is the link-preview card (1200 x 630) made for you.
   Swap it for a better one any time, keeping the name and size.
2. Set your domain (one time, from this folder):
     node set-domain.mjs yourdomain.co.ke
   This fills in canonical tags, share tags, structured data, sitemap.xml,
   robots.txt and llms.txt. Then you can delete set-domain.mjs.
3. Upload everything (index.html, shop/, ask/, visit/, 404.html, assets/ and
   the rest) to the root of your host.

CONNECTING THE DOMAIN
Buy or use the domain at your registrar, add it in your host's "Custom domain"
settings, then add the DNS records the host shows you. Turn on HTTPS.
Use one version only (with or without www) and redirect the other to it.
After it is live, submit https://yourdomain/sitemap.xml in Google Search Console.

EDITING
- Products, prices and phone numbers: products.js only.
- Pages: index.html, shop/index.html, ask/index.html, visit/index.html.
- If you change a page title or description, change it in that page's <head>
  and, to keep search results consistent, in the JSON-LD block under it.

TESTING ON YOUR COMPUTER
The site uses root links (/shop/), so open it through a local server rather
than double-clicking index.html. For example, in this folder run:
     npx serve
or use the Live Server extension in VS Code.
