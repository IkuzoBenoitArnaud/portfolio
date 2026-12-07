# Ikuzo Benoit Arnaud — Portfolio Website

A responsive personal portfolio built with plain HTML, CSS, and JavaScript.

## Files
- `index.html` — page content, metadata, structured data
- `styles.css` — theme, layout, responsive styles, reduced-motion support
- `script.js` — mobile navigation, active section, reveal animations, email form helper
- `assets/` — add your own images and CV here

## Before publishing
1. Replace the `IBA` portrait placeholder in `index.html` with your own portrait image. Example:
   ```html
   <img src="assets/profile.jpg" alt="Portrait of Ikuzo Benoit Arnaud">
   ```
   Then style the image in `.portrait-placeholder` / `.portrait-frame`.
2. Replace `ikuzobenoit@gmail.com` in `index.html` and `script.js` if this is not the public email address you want to use.
3. Add your CV as `assets/cv.pdf`, then add a visible CV link if you want visitors to download it.
4. Verify every social profile URL and add live project/demo URLs where available.
5. Review the skills list and remove anything you have not studied or practised. Items marked “learning” are deliberately framed as developing knowledge, not mastery.
6. Add real screenshots for projects when available. Current project panels are CSS illustrations, not screenshots of finished products.

## Run locally
Open `index.html` in a browser, or use the VS Code Live Server extension.

## Deploy
Upload the project folder to Netlify, or connect the repository to Netlify for continuous deployment.

## Contact form
The form uses a `mailto:` link. It opens the visitor's default email application and does not send messages directly from the website. For direct submissions, connect a form service such as Netlify Forms or Formspree and update the form markup and JavaScript accordingly.

## Notes
- Google Fonts and Boxicons are loaded from external CDNs, so those assets require an internet connection.
- The SEO description, Open Graph metadata, and Person structured data are included. Add your final public domain and social preview image before sharing widely.
