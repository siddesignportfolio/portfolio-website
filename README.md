# Siddharth Dave: portfolio

A static site: plain HTML, CSS and JavaScript. Nothing to install or build.

## Edit it
- All words, pictures and links are in `js/content.js`. Text in `[square brackets]` is a slot to fill.
- Put pictures in `images/`, then refer to them as `"images/name.jpg"`. Keep each under about 500 KB.
- To use your own project drawings, set `images: { v1: "...", v2: "..." }` on a project. The three built-in drawings are examples.
- Open `index.html` in a browser to preview. A note at the bottom right counts the slots left.
- Unfilled slots, empty picture frames and sections with nothing in them are left out online. Add `?live` to the address to see the public version on your computer.

## Publish it
**GitHub, in the browser**
1. Go to github.com/new, name the repository (for example `portfolio`) and create it.
2. Choose "uploading an existing file". Drag in everything inside this folder, not the folder itself.
3. Press Commit changes.

**Or with git, in this folder**

    git init -b main
    git add .
    git commit -m "Portfolio site"
    git remote add origin <your repository URL>
    git push -u origin main

**Vercel**
1. On vercel.com sign in with GitHub, choose Add New, then Project, and import the repository.
2. Framework preset: Other. Leave the build command and output directory empty.
3. Press Deploy. Every later change on `main` updates the site.

## Files
- `js/content.js`: the content
- `js/lettering.js`: the single-stroke alphabet used for the name and headings
- `js/arm.js`: the arm that writes the name (two-link inverse kinematics)
- `js/drawings.js`: the gripper, drive base and gear train
- `js/main.js`: builds the page and runs the scrolling
- `css/style.css`: the design
