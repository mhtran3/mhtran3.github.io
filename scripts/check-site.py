"""Check local references and explicit byte budgets; no browser/a11y audit implied."""
from datetime import datetime, timezone
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit
import json
import re

ROOT = Path(__file__).resolve().parents[1]
REPORT = ROOT / 'site-check.json'


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.path, self.ids, self.refs, self.duplicates = path, set(), [], []
        self.videos, self.stories = [], []
        self.feed(path.read_text(encoding='utf-8'))

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if 'id' in attrs:
            if attrs['id'] in self.ids:
                self.duplicates.append(attrs['id'])
            self.ids.add(attrs['id'])
        if tag == 'video':
            self.videos.append(attrs)
        if 'data-story' in attrs:
            self.stories.append(attrs['data-story'])
        for attr in ('href', 'src', 'poster', 'data-poster'):
            if attrs.get(attr):
                self.refs.append(attrs[attr])


def main():
    # Scope the redesigned entry points; retained legacy pages are not migrated here.
    pages = {p.resolve(): Page(p) for p in (ROOT / 'index.html', ROOT / 'colophon.html', ROOT / 'practice.html')}
    errors, count = [], 0
    references = []
    for path, page in pages.items():
        errors.extend(f'{path.name}: duplicate ID {i}' for i in page.duplicates)
        for target in page.stories:
            if target not in page.ids:
                errors.append(f'{path.name}: missing story {target}')
        for video in page.videos:
            # A story's videos may carry data-poster instead: home.js sets the still when the story opens.
            if any(attr not in video for attr in ('controls', 'playsinline', 'aria-label')) or not ('poster' in video or 'data-poster' in video):
                errors.append(f'{path.name}: video needs controls, inline playback, a poster and an accessible label')
            if 'autoplay' in video or video.get('preload') != 'none':
                errors.append(f'{path.name}: videos must defer loading; autoplay is managed by visibility, not the HTML autoplay attribute')
            if 'data-autoplay' in video:
                if video['data-autoplay'] != 'visible' or any(attr not in video for attr in ('muted', 'loop')):
                    errors.append(f'{path.name}: visible autoplay needs muted, loop, and native controls')
        references.extend((path, ref) for ref in page.refs)
    for path in (ROOT / 'home.css', ROOT / 'gallery.css', ROOT / 'cafe.css', ROOT / 'practice.css'):
        references.extend((path, match[1].strip()) for match in re.findall(
            r'url\(\s*([\'"]?)(.*?)\1\s*\)', path.read_text(encoding='utf-8')))
    for origin, ref in references:
        parsed = urlsplit(ref)
        if parsed.scheme or parsed.netloc:
            continue
        count += 1
        target = (origin.parent / unquote(parsed.path)).resolve() if parsed.path else origin.resolve()
        if not target.is_relative_to(ROOT):
            errors.append(f'{origin.name}: reference outside site: {ref}')
        elif not target.is_file() and target != REPORT:
            errors.append(f'{origin.name}: missing file: {ref}')
        elif parsed.fragment and target in pages and unquote(parsed.fragment) not in pages[target].ids:
            errors.append(f'{origin.name}: missing fragment: {ref}')
    budgets = [
        ('homepage_js', ['home.js', 'lighting.js', 'cafe.js'], 44 * 1024),
        ('stylesheets', ['home.css', 'gallery.css', 'cafe.css'], 72 * 1024),
        ('practice_page', ['practice.html', 'practice.css', 'practice.js', 'practice-rules.js', 'practice-questions.js'], 40 * 1024),
        ('tarot_code', ['tarot.js', 'tarot.css'], 28 * 1024),
        ('tarot_lines', ['tarot-lines.js'], 96 * 1024),
        ('tarot_cards', [f'assets/tarot/{n:02}.webp' for n in range(22)], 22 * 200 * 1024),
        ('bricolage_fonts', ['assets/fonts/bricolage-grotesque-latin.woff2', 'assets/fonts/bricolage-grotesque-latin-ext.woff2', 'assets/fonts/bricolage-grotesque-vietnamese.woff2'], 128 * 1024),
        ('reflection_fonts', ['assets/fonts/fraunces/fraunces-medium-latin.woff2', 'assets/fonts/fraunces/fraunces-medium-latin-ext.woff2', 'assets/fonts/fraunces/fraunces-medium-vietnamese.woff2'], 80 * 1024),
        ('cafe_table', ['assets/table-grain.webp', 'assets/fleck-soft.webp', 'assets/fleck-a.webp', 'assets/fleck-b.webp', 'assets/fleck-c.webp', 'assets/fleck-glow.webp'], 224 * 1024),
        ('branches', ['assets/canopy-fern.webp', 'assets/canopy-bougainvillea.webp'], 216 * 1024),
        ('seal_comparison', ['assets/seal-clio-before.webp', 'assets/seal-whig-before.webp'], 80 * 1024),
        ('cafe_fixtures', ['assets/trombone-lamp.svg', 'assets/plaster.svg', 'assets/cafe-lamp.svg'], 24 * 1024),
        ('paper_texture', ['assets/paper-do.svg'], 64 * 1024),
        ('featured_illustration', ['assets/hotpot.webp'], 150 * 1024),
        ('printed_apparel_photo', ['assets/mol-sweatshirt.webp'], 320 * 1024),
        ('selected_videos', [str(p.relative_to(ROOT)).replace('\\', '/') for p in sorted((ROOT / 'assets/media').glob('*.mp4'))], 5 * 1024 * 1024),
    ]
    sizes = {}
    for media in (ROOT / 'assets/media').glob('*.mp4'):
        if media.stat().st_size > 2 * 1024 * 1024:
            errors.append(f'{media.name}: clip exceeds 2 MiB')
    for name, files, limit in budgets:
        size = sum((ROOT / f).stat().st_size for f in files)
        sizes[name] = {'files': files, 'bytes': size, 'budget_bytes': limit}
        if size > limit:
            errors.append(f'{name}: {size} bytes exceeds {limit}')
    if errors:
        raise SystemExit('\n'.join(errors))
    result = {
        'generated_at_utc': datetime.now(timezone.utc).isoformat(timespec='seconds'),
        'scope': 'Homepage, colophon, practice page, and their stylesheets. Manual source check, not live deployment telemetry.',
        'result': 'pass', 'local_references_checked': count, 'file_sizes': sizes,
        'play_on_request_videos': sum('data-autoplay' not in video for page in pages.values() for video in page.videos),
        'visibility_autoplay_videos': sum('data-autoplay' in video for page in pages.values() for video in page.videos),
        'not_checked': ['external URLs', 'browser layout', 'keyboard interactions',
                        'screen readers', 'Lighthouse', 'automated accessibility audit'],
    }
    REPORT.write_text(json.dumps(result, indent=2) + '\n', encoding='utf-8')
    print(json.dumps(result, indent=2))


if __name__ == '__main__':
    main()
