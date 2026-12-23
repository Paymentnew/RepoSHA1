# Paintings gallery

A lightweight, static gallery website built with plain HTML, CSS and JavaScript. There is no build step or package installation.

## View locally

Open `index.html` in a browser, or serve the project folder locally:

```sh
python3 -m http.server 3000
```

Then visit `http://localhost:3000`.

## Add or edit paintings

1. Put the artwork image in `assets/` (SVG, JPEG, PNG and WebP are supported by browsers).
2. Edit the `paintings` array in `paintings.js`. Each entry has this shape:

   ```js
   {
     id: 7,
     title: "Painting title",
     year: 2025,
     medium: "oil",
     size: "50 × 70 cm",
     image: "assets/my-painting.jpg",
     alt: "A concise description of the artwork"
   }
   ```

3. Use `oil` or `acrylic` for the current gallery filters. To add another medium, add a corresponding filter button in `index.html`.
4. Replace the sample artist bio and `hello@example.com` contact address in `index.html` before publishing.

The six included SVG files are sample placeholder artwork; the titles, years, sizes, bio and contact address are example content. Replace them with your own work and details.
