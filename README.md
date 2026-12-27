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
| `products/`, `checkout/` | Shop pages that come from the BlinQ iWidget |
| `404.html` | Page not found |
| `assets/css/global.css` | Fonts, colours, sizes, main tags and buttons |
| `assets/css/layout.css` | Top bar, header, menu and footer |
| `assets/css/blocks.css` | Reusable blocks |
| `assets/js/main.js` | Menu, carousels, tabs, contact form and scroll effects |
| `assets/js/analytics.js` | Google Analytics (works on the real domain only) |
| `assets/images`, `assets/icons`, `assets/fonts` | Pictures (WebP), icons and the Poppins font |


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

**New picture.** Save it as WebP with a short name of two or three words, such as `navy-honeycomb-blind.webp`. Set `width`, `height` and `alt` in the `img` tag.

**BlinQ iWidget.** Replace the `iwidget-box` with the widget code on the `products/` pages and on `checkout/`.

**Contact forms.** For now a form opens the visitor's email app with the details filled in. To send forms to a form service instead, change the `action` of each `contact-form` from the email address to the address of that service. The JavaScript then steps aside and the browser sends the form.


## Move to the real domain

1. Upload everything in this folder to the main folder of the domain. All links are relative, so nothing needs to change.
2. Set `404.html` as the "page not found" page on the server.
3. Check that https://www.shadedbsa.com.au/sitemap_index.xml opens, then send it to Google Search Console and Bing Webmaster Tools.

The page addresses are the same as on the old website. The canonical links, sitemaps and social sharing tags already use the real domain.


## Credits

- Font: [Poppins](https://fonts.google.com/specimen/Poppins), SIL Open Font License (`assets/fonts/poppins-license.txt`)
- Solid icons: [Font Awesome Free](https://fontawesome.com/license/free), CC BY 4.0
