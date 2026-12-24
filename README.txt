Sherif's Biryani - 3D website sample
====================================

HOW TO OPEN
  Double-click index.html. It opens in your browser (Chrome, Edge, Safari or Firefox).
  Keep index.html and three.min.js in the same folder.

HOW TO PUT IT ONLINE
  Upload the whole folder to any web host (Netlify Drop, Vercel, GitHub Pages, or your
  hosting provider). No build step is needed.

WHAT TO CHANGE
  Open index.html in any text editor (VS Code, Notepad).
  - Menu dishes and prices: search for  <ul class="menu">
  - Address, hours and phone: search for  id="visit"
  - Colours: the --bg1, --bg2, --ink and --accent values near the top
  - Section text: the <section> blocks in the middle of the file

ABOUT THE POT IMAGE
  The pot picture is embedded inside index.html so the page works when double-clicked.
  images/ holds the same cutout with a transparent background (PNG and WebP) for reuse
  on social media, menus or banners.
  To use a new pot photo, give it a transparent background and replace the long
  data:image/webp;base64,... text on the line starting  var IMG=  with the new image.

NOTES
  - All prices, hours and phone numbers are placeholders.
  - The Google Fonts (Rozha One, Hind) need internet. Without it the page falls back to
    Georgia and system fonts.
