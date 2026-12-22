/**
 * Build output tests. Require a pre-built dist/ — run after `npm run build`.
 * Skipped automatically if dist/ doesn't exist (e.g. fresh checkout).
 */
import { projects } from '../src/data/profile';
import { describe, it, expect, beforeAll } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { load, type CheerioAPI } from 'cheerio';

const DIST = new URL('../dist', import.meta.url).pathname;
const hasDist = existsSync(DIST);

const AGI_POST_PATH = 'blog/what-to-do-if-you-take-agi-seriously/index.html';
const hasAgiPost = existsSync(join(DIST, AGI_POST_PATH));

function readHtml(relPath: string): CheerioAPI {
  const abs = join(DIST, relPath);
  expect(existsSync(abs), `Expected dist file to exist: ${relPath}`).toBe(true);
  return load(readFileSync(abs, 'utf-8'));
}

describe.skipIf(!hasDist)('Build output', () => {
  describe('dist/index.html (homepage)', () => {
    let $: CheerioAPI;

    beforeAll(() => {
      $ = readHtml('index.html');
    });

    it('has correct <title>', () => {
      expect($('title').text()).toBe('Sunil Bastola, Applied AI Engineer');
    });

    it('has lang="en" on <html>', () => {
      expect($('html').attr('lang')).toBe('en');
    });

    it('has theme-init script in <head>', () => {
      const headScripts = $('head script')
        .map((_, el) => $(el).html())
        .get();

      expect(
        headScripts.some((s) => s?.includes('localStorage.getItem') && s?.includes('data-theme'))
      ).toBe(true);
    });

    it('has bio text', () => {
      expect($('.home-bio').text()).toContain('Sunil Bastola');
      expect($('.home-bio').text()).toContain('applied AI engineer focused on trustworthy AI');
    });

    it('always has Writing in the menu', () => {
      expect($('.site-header__nav a[href="/blog/"]').text().trim()).toBe('Writing');
    });

    it('linkedin link is external with noopener', () => {
      const li = $('.home-links a[href*="linkedin"]');
      expect(li.attr('rel')).toContain('noopener');
      expect(li.attr('target')).toBe('_blank');
    });

    it('does not render broken blog post links', () => {
      $('.blog-posts a').each((_, el) => {
        const href = $(el).attr('href');
        expect(href).toMatch(/^\/blog\//);
      });
    });

    it('has valid <time datetime> on each listed post', () => {
      $('.blog-posts time').each((_, el) => {
        expect($(el).attr('datetime')).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      });
    });
  });

  describe('dist/blog/index.html (blog list)', () => {
    let $: CheerioAPI;

    beforeAll(() => {
      $ = readHtml('blog/index.html');
    });

    it('has correct <title>', () => {
      expect($('title').text()).toBe('Writing — Sunil Bastola');
    });

    it('has a <h1>', () => {
      expect($('main h1').text().trim()).toBe('Writing');
    });

    it('does not render broken blog post links', () => {
      $('.blog-posts a').each((_, el) => {
        const href = $(el).attr('href');
        expect(href).toMatch(/^\/blog\//);
      });
    });
  });

  describe.skipIf(!hasAgiPost)(
    'dist/blog/what-to-do-if-you-take-agi-seriously/index.html (blog post)',
    () => {
      let $: CheerioAPI;

      beforeAll(() => {
        $ = readHtml(AGI_POST_PATH);
      });

      it('has correct <title>', () => {
        expect($('title').text()).toContain('What to Do If You Take AGI Seriously');
      });

      it('has <meta name="description">', () => {
        const content = $('meta[name="description"]').attr('content');
        expect(content).toBeTruthy();
        expect(content!.length).toBeGreaterThan(20);
      });

      it('has .post-title h1', () => {
        expect($('h1.post-title').text()).toContain('What to Do If You Take AGI Seriously');
      });

      it('has .post-meta with <time>', () => {
        const time = $('.post-meta time');
        expect(time.length).toBe(1);
        expect(time.attr('datetime')).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      });

      it('has reading progress bar', () => {
        expect($('#reading-progress').length).toBe(1);
      });

      it('has TOC sidebar', () => {
        expect($('#toc-sidebar').length).toBe(1);
      });

      it('TOC has multiple entries', () => {
        expect($('#toc-sidebar a').length).toBeGreaterThan(5);
      });

      it('TOC entries link to heading anchors', () => {
        $('#toc-sidebar a').each((_, el) => {
          expect($(el).attr('href')).toMatch(/^#/);
        });
      });

      it('article has h2 headings', () => {
        expect($('article h2').length).toBeGreaterThan(3);
      });

      it('h2 headings have id attributes for anchor links', () => {
        $('article h2').each((_, el) => {
          expect($(el).attr('id')).toBeTruthy();
        });
      });

      it('theme-init script is in <head>', () => {
        const headScripts = $('head script')
          .map((_, el) => $(el).html())
          .get();

        expect(headScripts.some((s) => s?.includes('localStorage.getItem'))).toBe(true);
      });
    }
  );

  describe('dist/resume/index.html', () => {
    it('marks only the current job as present', () => {
      const text = readHtml('resume/index.html')('.resume').text();
      expect(text.match(/Present/g)).toHaveLength(1);
      expect(text).toContain('Dec 2024 – Present');
      expect(text).not.toContain('Expected');
    });
  });

  describe('projects', () => {
    it('gives every project one entry on the home page and on the projects page', () => {
      const home = readHtml('index.html');
      const page = readHtml('projects/index.html');
      for (const { slug, name } of projects) {
        expect(home(`#work a[href="/projects/#${slug}"]`).text()).toBe(name);
        expect(page(`#${slug} h2`).text()).toBe(name);
        expect(page(`#${slug} .art`).children().length, `${slug} drawing`).toBeGreaterThan(0);
      }
    });
  });

  describe('every page', () => {
    const pages = [
      'index.html',
      'projects/index.html',
      'resume/index.html',
      'blog/index.html',
      'bookshelf/index.html',
      'favourites/index.html',
      '404.html',
    ];

    it.each(pages)('%s has no phone number and no broken internal links', (page) => {
      const $ = readHtml(page);
      expect($('a[href^="tel:"]').length).toBe(0);
      expect($('body').text()).not.toMatch(/\+61/);

      $('a[href^="/"], link[rel="icon"]').each((_, el) => {
        const path = $(el).attr('href')!.split('#')[0];
        const found = [path, `${path.replace(/\/$/, '')}/index.html`].some((p) =>
          existsSync(join(DIST, p))
        );
        expect(found, `${page} links to ${path}`).toBe(true);
      });

      const og = new URL($('meta[property="og:image"]').attr('content')!).pathname;
      expect(existsSync(join(DIST, og)), `${page} share image ${og}`).toBe(true);
    });
  });

  describe('dist/CNAME', () => {
    it('exists and contains the custom domain', () => {
      const cname = readFileSync(join(DIST, 'CNAME'), 'utf-8').trim();
      expect(cname).toBe('sunilbastola.github.io');
    });
  });
});
