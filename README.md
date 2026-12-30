# bits of benjamin

Source for [bitsofbenjamin.com](https://bitsofbenjamin.com): a hand-rolled Jekyll site, built and hosted by GitHub Pages straight from `main`. No theme, no build workflow, one stylesheet.

## Writing a post

Every post lives in `_posts/` as `YYYY-MM-DD-some-title.md` and belongs to one section. Unfinished posts go in `_drafts/` (no date in the filename) and don't publish until you move them. `scripts/publish-draft <slug> [...]` does the move, naming the file from the draft's `date:` (today if it has none). It refuses drafts that still have a `# date check:` comment.

```yaml
---
title: The FJ cowl panel that left on the freeway
section: tinkering        # tinkering | kitchen | eating-out | reading | thinking
tags: [fj-cruiser, paint] # optional
description: One line saying what the post is ("Mexican restaurant in Sandy …", "A recipe for …"). Required; shown on cards, as the RSS entry, and as the meta description.
image: /assets/img/posts/fj-cowl.jpg   # optional cover photo
image_alt: The repainted cowl panel next to the windshield
easter_egg: The cowl is still out there on I-15.   # optional; title hover text + hidden ※ in the footer
updates:                  # optional; one item per later change to the post
  - date: 2026-12-18      # a day, YYYY-MM-DD; one update per day
    note: Second visit, for breakfast. Added the Sausage Breakfast Sandwich and Chai.
---
```

Each `updates` item adds an "Updated" date to the post's header, a line in its Updates footer, and its own RSS entry ("Updated: <title>", with the note as the summary). The latest update date also moves the post up the home page and section lists, and its cards show "updated <date>". The archive stays in publish order. `feed.xml` builds the feed; jekyll-feed skips generating one while that file exists.

For an RSS entry that isn't about one post, such as an announcement, add an item to `_data/feed_entries.yml` with `date`, `title`, `link` (a path on the site) and `note`. Give each link at most one item per day: the link and date are how readers tell entries apart. An item is published as soon as it is merged, even with a future date. A missing field or a repeated link and date fails the build.

Extra fields by section:

| section | fields | notes |
|---|---|---|
| `tinkering` | `tags` | Car posts get a car tag (`fj-cruiser`, `300cd`, `m850i`) so the Garage tile links to them. |
| `kitchen` | `cuisine`, `time_minutes`, `bake_time`, `serves` | `cuisine` drives the kitchen filter. `bake_time` is in minutes. The "Copy ingredients" button copies every bullet list between `## Ingredients` and the next `##` heading, including lists under `###` subheadings. |
| `eating-out` | `place`, `cuisine`, `price`, `verdict`, `website`, `google_maps` | `price` is one of the ranges in `_data/prices.yml` (`Under $10`, `$10-$20`, `$20-$30`, `$30-$50`, `$50-$100`, `$100+`): per person, food and drinks, alcohol excluded, after tax, before tip. Any other value fails the build. Value for money goes in `ratings` as `Value`, not in `price`. `website` and `google_maps` are URLs, shown as "Website" and "Google Maps" links. `place` and `cuisine` take one value or a list (`place: [SoCal, Taipei]`, `cuisine: [Mexican, Salvadoran]`); each list value gets its own filter chip. Keep spelling consistent (`SoCal`, `Taipei`, `Utah`); filters are built from the exact values. |
| `eating-out` event | `restaurant`, `event`, `verdict`, `ratings`, `menu` | An event at a restaurant that already has a post (a pop-up, a tasting, a tuna cutting). `restaurant` is that post's slug (`ut-craft-ramen`). Links always come from it; `place`, `cuisine` and `price` do too unless the event sets its own (a sushi event at a ramen shop sets `cuisine: Sushi`). `event` is the short name listed on the restaurant's post. `ratings` is a list like `menu` for things that aren't dishes (`Food`, `Experience`). Event posts stay off the Eating out grid; the restaurant's card counts them. |
| `reading` | `tags`, `book`, `book_author`, `rating`, `goodreads` | `book` turns on the fact strip. `book_author` is the book's author; don't use `author`, which feeds and SEO tags read as the post's author. `rating` is a star string like `verdict`. `goodreads` is the review URL. `image` is the cover; with it, the listing card shows the cover as a thumbnail. Spoilers are `<label class="spoiler"><input type="checkbox" aria-label="Show spoiler"><span>…</span></label>`: hidden behind "(view spoiler)" until clicked. |
| `thinking` | `tags` | |

Filter chips on each section page are generated from the values your posts use, so a new cuisine or place shows up automatically. Filters also work from the URL: `/eating-out/?place=Taipei`, `/tinkering/?tags=fj-cruiser`, `/archive/?section=kitchen`.

Photos go in `assets/img/posts/<post-slug>/`. Run `scripts/resize-photos` before committing: it shrinks any JPEG under `assets/img/posts/` to 1600px wide and strips EXIF (including GPS), in place. Photos it has already processed are skipped. Pass a directory or file to limit it.

## Editing the homepage

Most homepage content is in `_data/`, not HTML:

- `now.yml`: the Now card. Bump `updated` when you change it.
- `projects.yml`: project tiles. `status` is `live` or `tinkering`; one can be `featured`.
- `garage.yml`: the cars and the tag each one links to.
- `bookshelf.yml`: the reading tile.
- `sections.yml`: section names, numbers, blurbs and which filters each one has.

The hero copy is in the front matter of `index.html`. Colors and fonts are CSS variables at the top of `assets/css/site.css`.

## Chinese version

The site has a Traditional Chinese (`zh-TW`) side under `/zh/`. The homepage and a few posts are translated.

- `_config.yml` gives everything `lang: en`, and everything under `zh/` `lang: zh-TW`. A page's translation lives at the same URL with `/zh` in front: `zh/index.html` is `/zh/`, and a post in `zh/_posts/` with the same filename as the English one gets `/zh/<year>/<month>/<slug>/`.
- When a translation exists, the header shows a 中文 / English link and the `<head>` gets `hreflang` links. Nav links go to the Chinese page when there is one, else to the English one.
- Lists (homepage, section pages, archive) are built from the English posts. A card shows the Chinese post instead when one exists, and marks untranslated posts `lang="en"`.
- The RSS feed has only the English posts.
- Interface text is in `_data/i18n.yml`, one block per language. A string added to a template goes in both blocks.
- `_data/zh-TW/` holds Chinese copies of `sections.yml`, `projects.yml` and `garage.yml`. When you change the English file, change the Chinese one too. `now.yml` there is shown only while its `updated` is as new as the English one, so a stale translation falls back to English. `bookshelf.yml` there holds only the blurb and the Someday line; the book lists always come from the English file.
- Section pages, the archive and the post layout's fact strip still have English labels (filters, "Place", "Cuisine", ...). Those go in `_data/i18n.yml` when the first Chinese section page, or eating-out, kitchen or reading post, is added.

## Running it locally

Needs Ruby and Bundler. If `bundle` isn't found, install it with `gem install --user-install bundler` and add its bin directory (`ruby -e 'print Gem.user_dir'` + `/bin`) to your `PATH`.

```sh
bundle install
bundle exec jekyll serve --drafts
```

Then open http://localhost:4000. `--drafts` shows drafts as if they were published.

## Hosting

GitHub Pages builds the site from `main` (Settings → Pages → Deploy from a branch → `main` / root). The custom domain comes from `CNAME`.
