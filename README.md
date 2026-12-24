# mhtran3.github.io

My personal site: a small collection of my art, teaching and engineering work, set in a café inspired by The Leaf in Đà Nẵng. The light follows your time of day, and a few things in the café respond when you touch them.

Live at https://mhtran3.github.io.

## What's here

- `index.html`: the homepage: the café, my work laid out as papers on the table, and the full project stories
- `colophon.html`: how the site is built and who made what
- `404.html`: the page for a link that leads nowhere
- `Michael_Tran_Resume.pdf`: my resume, linked from the welcome wall and the counter. The file name stays the same when the resume is updated, so links to it keep working
- `home.css`, `gallery.css`, `cafe.css`: base layout; fonts and stories; the café itself
- `home.js`: turns the papers on the table, opens project stories as dialogs, plays the silent loops when they're in view, and runs the seal before-and-after
- `lighting.js`: the time-of-day light, the time slider and the Eye candy switch
- `cafe.js`: the things you can touch: the lamps, the espresso machine, the drinks and the counter gate
- `tarot.js`, `tarot-lines.js`, `tarot.css`: something hidden on the counter. They load only once it's found. The words are all in `tarot-lines.js`. A few of them describe what's drawn on the cards, so check `looks` there if the pictures change
- `practice.html`, `practice.css`, `practice.js`: a draft of an SAT practice page that adjusts to the student. Nothing links to it yet. `practice-rules.js` decides which question comes next
- `practice-questions.js`: the questions for that page. The copy here is empty, because the questions belong to whoever wrote them; the format is explained at the top of the file
- `assets/tarot/`: its pictures, numbered 00 to 21. To replace one, save the new picture as a WebP under the same number. Any size works, and about 570 by 980 pixels looks sharp on every screen. `wear.webp` is the light wear laid over them, made by `scripts/tarot/build-tarot.py`
- `scripts/check-site.py`: checks local links, IDs and file sizes before I publish
- `scripts/stamp-assets.py`: tags each stylesheet and script link with a hash of its contents, so a new page never loads an old cached file
- `scripts/light/build-light.py`: builds the leaf-light images in `assets/` from the original shapes in `scripts/light/source/`, varying the sun spots and softening edges by leaf height
- `.github/workflows/check-site.yml`: runs both scripts on every push and pull request, and fails if a link is broken, a file is over budget or a stamp is out of date
- `assets/`: images, fonts and clips. A file ending in a width, like `tiger-cos-360.webp`, is a smaller copy of the image with the same name, used for its thumbnail on the table; the stories use the full one. `social-preview.jpg` is the card shown when someone shares a link to the site
- `robots.txt`, `sitemap.xml`: point search engines to the homepage and the colophon

It's plain HTML, CSS and JavaScript with no build step. To preview it, serve the folder (for example `python -m http.server`) and open http://localhost:8000.

## Credits

- Fonts: [Bricolage Grotesque](https://ateliertriay.github.io/bricolage/) by Mathieu Triay, and [Fraunces](https://fraunces.undercase.xyz/) by Phaedra Charles and Flavia Zimbardi, both under the SIL Open Font License (see `assets/fonts/`).
- Class of 2023 jacket photo: Denise Applewhite, Princeton University Office of Communications.
- The game footage uses third-party sprites and environment art. The hotpot illustration depicts characters from Zenless Zone Zero.
- Tarot cards: drawn by Pamela Colman Smith for the 1909 Rider-Waite-Smith deck, in the public domain in the US and UK. The cleaned-up scans are from the [Geldard set on Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Rider-Waite-Smith_tarot_deck_(Geldard)), marked public domain there, by way of [TarotCards](https://github.com/mixvlad/TarotCards).
- The fern over the table is cut from my own photo of the café's skylight. The bougainvillea and the leaf shapes in the sunlight come from AI-generated paintings, and the wood grain, paper texture and light patterns are generated in code. They're decoration, not my artwork. I built the site with AI assistance for code and writing.

## License

All rights reserved. My artwork and writing here aren't free to reuse; please ask me first. See `LICENSE` for the details and for the things that belong to other people.

## For later

My dog will stand behind the counter once I've drawn him: add transparent images inside `.counter-dog` with `data-pose="awake"` (and optionally `"blink"` and `"nap"`), all the same size, and `cafe.js` takes care of the rest.
