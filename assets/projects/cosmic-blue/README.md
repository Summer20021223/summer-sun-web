# cosmic-blue

Expected files for this project (referenced directly by `cosmic-blue.html` and the homepage card in `index.html`):

| File | Used for | Notes |
|---|---|---|
| `cover.jpg` | Homepage card still image + hero poster | Replaces `cover.svg`. After adding, update the `src`/`poster` references in `index.html` and `cosmic-blue.html` (marked with HTML comments). |
| `hover.mp4` | Homepage card hover video | Short muted loop, a few seconds is enough. |
| `hero.mp4` | Large full-width video at top of project page | Optional — if you'd rather use a still image here, just delete the `<video>` block and keep the `<img>`. |
| `images/pair-1.jpg`, `images/pair-2.jpg` | Side-by-side media section | Similar aspect ratio to each other looks best. |
| `images/wide.jpg` | Very wide horizontal section | Wide/panoramic crop, e.g. 21:9. |
| `images/large.jpg` | Second large media section | 16:9 works well. |
| `images/portrait.jpg` | Portrait-oriented section | Taller than wide, e.g. 4:5. |
| `process/process-1.jpg` (and more) | Process documentation section | Add as many as you want, then duplicate the markup block in `cosmic-blue.html`. |
| `videos/` | Extra video clips | Empty for now — use for any additional in-page video beyond hero/hover. |

Everything currently points at the placeholder `.svg` files generated for this framework. Swap the file and update the matching `src` (and file extension) at the HTML comment marked for that slot — the layout will not change.
