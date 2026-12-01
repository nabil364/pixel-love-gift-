# A Little Pixel Love ♡

A responsive, GitHub Pages-ready mini gift page with a 16-bit pixel-art portrait, cursor/touch-following pupils, automatic blinking, a note popup, floating hearts, and an optional original synthesized chiptune.

## Preview locally

Open `index.html` in a modern browser. For the most reliable local preview, run a small server from this folder:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish with GitHub Pages

1. Create a new public GitHub repository, for example `pixel-love-gift`.
2. Upload **all** files and folders from this project. Keep `index.html`, `style.css`, `script.js`, and the `assets` folder together.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then save.
6. After GitHub finishes publishing, the page URL will look like `https://YOUR-USERNAME.github.io/pixel-love-gift/`.

## Customize the note

Open `index.html` and edit the text inside the `.note-copy` paragraph. You can also change the headline and speech bubble there.

## Eye positioning

The two eye overlays are positioned in `style.css` with `.eye-left` and `.eye-right`. They are calibrated for the included `assets/pixel-girl.png` portrait. If you replace the image, adjust those percentages too.

The music button plays a short original chiptune created with the browser's Web Audio API; it does not load an external music file.
