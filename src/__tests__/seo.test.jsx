import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render } from '@testing-library/react';
import SEO from '../Component/SEO';

function jsonLd() {
  return [...document.querySelectorAll('script[type="application/ld+json"]')].map(
    (script) => JSON.parse(script.textContent)
  );
}

afterEach(() => {
  cleanup();
  document.head.innerHTML = '';
  document.title = '';
});

describe('SEO', () => {
  it('uses the new domain and emits one set of schemas on Home', () => {
    render(<SEO page="home" />);

    expect(document.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
      'https://muhammad-bin-naveed.vercel.app/'
    );
    expect(jsonLd().map((schema) => schema['@type'])).toEqual([
      'Person',
      'WebSite',
      'FAQPage', 'Service', 'WebPage',
    ]);
  });

  it('replaces the previous page schemas on navigation', () => {
    const { rerender } = render(<SEO page="home" />);

    rerender(<SEO page="about" />);

    expect(document.title).toContain('About Muhammad Bin Naveed');
    expect(document.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
      'https://muhammad-bin-naveed.vercel.app/About'
    );
    expect(jsonLd().map((schema) => schema['@type'])).toEqual(['Person', 'FAQPage', 'WebPage']);
  });

  it('describes each project with its actual stack', () => {
    render(<SEO page="project" />);

    const [projects] = jsonLd();
    const byName = Object.fromEntries(
      projects.itemListElement.map(({ item }) => [item.name, item.description])
    );

    expect(byName.Click2Print).toContain('PHP');
    expect(byName['IQX World']).toContain('PHP');
    expect(byName['Faiz Alam Faizi Portfolio']).toContain('MERN');
    expect(byName['AI Transport Ltd']).toContain('PHP');
  });
});
