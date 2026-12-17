import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render } from '@testing-library/react';
import SEO from '../Component/SEO';
import FAQ from '../Component/FAQ';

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
      'Service', 'FAQPage', 'WebPage',
    ]);
  });

  it('replaces the previous page schemas on navigation', () => {
    const { rerender } = render(<SEO page="home" />);

    rerender(<SEO page="about" />);

    expect(document.title).toContain('About Muhammad Bin Naveed');
    expect(document.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
      'https://muhammad-bin-naveed.vercel.app/About'
    );
    expect(jsonLd().map((schema) => schema['@type'])).toEqual(['Person', 'FAQPage', 'ProfilePage']);
    expect(jsonLd()[2].mainEntity['@id']).toBe(jsonLd()[0]['@id']);
  });

  it.each(['home', 'about', 'project', 'contact'])('matches visible questions and answers on %s', (page) => {
    const { container } = render(<><SEO page={page} /><FAQ page={page} /></>);
    const schema = jsonLd().find((entry) => entry['@type'] === 'FAQPage');
    expect(schema.mainEntity.map((q) => [q.name, q.acceptedAnswer.text])).toEqual(
      [...container.querySelectorAll('details')].map((item) => [
        item.querySelector('h3').textContent, item.querySelector('p').textContent,
      ])
    );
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
