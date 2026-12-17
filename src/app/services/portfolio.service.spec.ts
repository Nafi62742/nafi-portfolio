import { TestBed } from '@angular/core/testing';

import { PortfolioService } from '@services/portfolio.service';

/**
 * Builds the URL slug the same way the detail routes do.
 *
 * @param value - Project name or publication title
 * @returns The URL slug
 */
function toSlug(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-');
}

describe('PortfolioService', () => {
  let service: PortfolioService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PortfolioService);
  });

  it('gives every project a unique slug that resolves back to it', () => {
    const slugs: Array<string> = service.getProjects().map(p => toSlug(p.name));

    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) {
      expect(service.getProjectBySlug(slug)).withContext(slug).toBeDefined();
    }
  });

  it('gives every publication a unique slug that resolves back to it', () => {
    const slugs: Array<string> = service.getPublications().map(p => toSlug(p.title));

    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) {
      expect(service.getPublicationBySlug(slug)).withContext(slug).toBeDefined();
    }
  });

  it('returns undefined for an unknown slug', () => {
    expect(service.getProjectBySlug('no-such-project')).toBeUndefined();
    expect(service.getPublicationBySlug('no-such-paper')).toBeUndefined();
  });

  it('marks every project as office or personal work', () => {
    for (const project of service.getProjects()) {
      expect(['office', 'personal']).withContext(project.name).toContain(project.category);
    }
  });
});
