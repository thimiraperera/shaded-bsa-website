# Shaded BSA website

The website of Shaded BSA (blinds, shutters and curtains in Melbourne), made with plain HTML, CSS and JavaScript.
There is nothing to install and no build step: change a file, refresh the page, done.

Real domain: https://www.shadedbsa.com.au/


## See it on your computer

The icons need a small local web server, so do not open the files with a double click. Use one of these:

- **VS Code**: install the "Live Server" extension, right-click `index.html` and choose "Open with Live Server".
- **Python**: run `python -m http.server` in this folder and open http://localhost:8000.


## Folders

| Place | What is inside |
| --- | --- |
| `index.html` | Home page |
| `about/`, `contact/`, `roller-blinds/` ... | One folder for each page. The folder name is the page address |
| `products/` | Shop page with the place for the BlinQ iWidget |
| `checkout/` and the folders inside `products/` | Shop addresses that open the shop page for now |
| `404.html` | Page not found |
| `assets/css/global.css` | Fonts, colours, sizes, main tags and buttons |
| `assets/css/layout.css` | Top bar, header, menu and footer |
| `assets/css/blocks.css` | Reusable blocks |
| `assets/js/main.js` | Menu, carousels, tabs and scroll effects |
| `assets/images`, `assets/icons`, `assets/fonts` | Pictures (WebP), icons and the Poppins font |
| `robots.txt`, `llms.txt`, the sitemaps | Files for search engines, same addresses as on the old website |
| `.htaccess` | Settings for the web server: old addresses, https and caching |


## Not connected yet

These parts are design only. The HTML of each one has a note with the questions to ask the owner first.

| Part | Where | What it does now |
| --- | --- | --- |
| Contact form | `contact/` and the 12 product pages | Checks the fields, but sends nothing |
| Google reviews | Home, `about/` | Shows fixed copies |
| Instagram photos | Home | Shows fixed copies |
| BlinQ iWidget | `products/` | Shows a box. `checkout/` and the 17 addresses inside `products/` open this page |


## Google and SEO

Titles, descriptions and canonical links are the same as on the old website. The share tags and schema come from there too, with the new picture addresses.

| What | Where |
| --- | --- |
| Google Analytics tag (`G-23FHGY6JV6`) | In the head of every page. Do not change it: Google Search Console may use it to check who owns the website |
| Bing code (`msvalidate.01`) | In the head of every page |
| Sitemaps | `sitemap_index.xml` leads to the two others |
| Old page and picture addresses | `.htaccess` sends them to the new ones |

The line above the Google tag switches it off on test copies, so only visits on shadedbsa.com.au are counted.


## Change colours, sizes and fonts

Everything is at the top of `assets/css/global.css`, under `:root`. The lighter and darker shades are mixed from the main colours, so changing `--gold` or `--charcoal` updates the whole website.

The page is at most 1920px wide and the content takes 90% of it (`.container`). The top bar, header and footer backgrounds are full width.

| Screen | Width |
| --- | --- |
| Desktop | 1367px and up |
| Laptop | 1025px to 1366px |
| Tablet | 768px to 1024px |
| Mobile | up to 767px |


## Reusable blocks

Copy the HTML of a block to another page and it looks the same there.

| Block | Class | See it on |
| --- | --- | --- |
| Page banner | `page-banner` | About |
| Hero with photos | `hero` | Home |
| Three steps | `steps` | Home |
| Carousel | `carousel` | Home |
| Product cards | `product-cards` | Home |
| Text beside a wide photo | `photo-split` | Home |
| Customer reviews | `reviews-box` | Home, About |
| Photos side by side | `photo-row` | Roller Blinds |
| Feature list | `feature-list` | Awnings |
| Free quote box | `quote-box` | Roller Blinds |
| Tabs | `tabs` | Plantation Shutters |
| Form beside the text | `side-card` | Roller Blinds |
| Contact form | `contact-form` | Contact |
| Contact cards | `contact-cards` | Contact |
| Questions that open and close | `accordion-item` | FAQs |
| Text beside a picture | `picture-row` | FAQs, About |
| Guide boxes and cards | `guide-box`, `guide-card` | How to Measure |
| Table | `size-table` | How to Measure |
| Blog cards | `post-cards` | Blog |
| Long text | `long-text` | Terms and Conditions |
| Place of the BlinQ iWidget | `iwidget-box` | Products |

To make something rise into place while scrolling, add the class `reveal`.


## Common changes

**Menu or footer.** They are written in every page, which is good for search engines. Use "find and replace in all files" in your editor to change them everywhere.

**New page.** Copy the folder of a similar page and rename it. Change the title, description, canonical link and social sharing tags at the top, then the schema at the bottom. Add the address to `page-sitemap.xml`.

**New picture.** Save it as WebP with a short name of two or three words, such as `navy-honeycomb-blind.webp`. Set `width`, `height` and `alt` in the `img` tag. Use a new name when you replace a picture, because browsers keep the old one for a year.


## Move to the real domain

First:

1. Connect the contact form. Until then no enquiry reaches the business.
2. Connect the BlinQ iWidget on `products/`, `checkout/` and the 17 addresses inside `products/`. Keep the title and description of each address and remove its `refresh` line. If these addresses keep opening the shop page, Google may drop them from its results.
3. Save a full copy of the old website.

Then:

4. Replace the old website with everything in this folder, also the hidden file `.htaccess`. It works on Apache servers, like the one of the old website. On another kind of server, set up the same rules there.
5. Check that old addresses still work, for example https://www.shadedbsa.com.au/guides/ should open How to Install.
6. Send https://www.shadedbsa.com.au/sitemap_index.xml to Google Search Console and Bing Webmaster Tools again.
7. Open Google Analytics and check that your own visit is counted.


## Credits

- Font: [Poppins](https://fonts.google.com/specimen/Poppins), SIL Open Font License (`assets/fonts/poppins-license.txt`)
- Solid icons: [Font Awesome Free](https://fontawesome.com/license/free), CC BY 4.0
