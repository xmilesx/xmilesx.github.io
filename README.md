# Miles Gray portfolio

Static portfolio site, served by GitHub Pages at https://xmilesx.github.io/.

## Files

- `index.html` is the home page.
- `work/` holds the work sample pages linked from the home page. Each folder in `work/` is a self-contained demo or sample site, and `work/pdf/` holds the documents, sheets and slide talk as PDFs.
- `img/` holds the images.
- `media/` holds the demo video, its poster image and its captions.
- `.nojekyll` tells GitHub Pages to serve the files as they are.
- `robots.txt` and `sitemap.xml` help search engines find the pages.

## Editing

Edit any file on github.com (open it, click the pencil icon, then Commit changes). The live site updates within a minute or two.

To preview on your own computer, run this in the folder and open http://localhost:8000:

```
python3 -m http.server 8000
```

All paths are relative, so the site works from the site root with no build step.
