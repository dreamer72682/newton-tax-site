NEWTON COUNTY TAX COMMISSIONER WEBSITE — SETUP GUIDE
=====================================================

WHAT'S IN THIS FOLDER
  index.html            Home page
  property-taxes.html   Property taxes
  motor-vehicles.html   Tags & titles
  exemptions.html       Exemptions
  tax-sales.html        Tax sales
  faq.html              FAQ
  contact.html          Locations & contact
  accessibility.html    Accessibility statement
  css/styles.css        All colors and styling (brand colors are at the top)
  js/site.js            Mobile menu
  images/               Put your logo (logo.png) and favicon (favicon.png) here

These are plain HTML files: there's no database, no plugins and nothing to
patch or update. You can open index.html on your computer to preview the site.

STEP 1 — FILL IN THE PLACEHOLDERS
  Every spot that needs your office's real information is highlighted in pink
  on the page and starts with "TODO" in the files. Open each .html file in any
  text editor (Notepad works), search for TODO and replace it, including the
  <span class="todo"> tags around it. Links that need a real address start
  with "#TODO-". The most important ones are the online payment link and the
  bill search link from your payment vendor.

STEP 2 — ADD YOUR LOGO
  Save your logo as images/logo.png. On every page, replace
      <span class="seal" aria-hidden="true">NC</span>
  with
      <img src="images/logo.png" alt="Newton County Tax Commissioner logo">
  To match your logo exactly, change --green and --blue at the top of
  css/styles.css.

STEP 3 — HOST IT (FREE OR NEARLY FREE)
  Any static hosting service works. Good options:
    - Cloudflare Pages (free): drag and drop this folder at pages.cloudflare.com
    - Netlify (free tier): drag and drop at app.netlify.com/drop
    - GitHub Pages (free)
    - Newton County's IT department may already host county websites at no cost
  Then point your domain (newtoncountytax.com) at the new host. Your domain
  registrar or the host's instructions will walk you through this. Renewing
  the domain usually costs about $10–$20/year.

  Do not cancel your current hosting until the new site is live and you've
  confirmed the online payment and bill search links work.

STEP 4 — UPDATING THE SITE LATER
  Edit the .html file and re-upload it. To post an announcement, edit the
  yellow "Notice" bar near the top of each page. Delete that bar when there
  is nothing to announce.
