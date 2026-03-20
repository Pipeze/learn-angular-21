import { describe, it, expect, beforeEach } from 'vitest';
import { TestBed, ComponentFixture } from '@angular/core/testing';
import { Component } from '@angular/core';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { FeaturePage } from './feature-page';

@Component({
  template: `
    <app-feature-page title="Test Feature" version="v19" [docsUrl]="docsUrl">
      <div explanation>Explanation content</div>
      <div demo>Demo content</div>
      <div source>Source content</div>
      <div takeaways>Takeaways content</div>
    </app-feature-page>
  `,
  imports: [FeaturePage],
})
class TestHost {
  docsUrl: string | undefined = 'https://angular.dev/test';
}

describe('FeaturePage', () => {
  let fixture: ComponentFixture<TestHost>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestHost],
      providers: [provideAnimationsAsync()],
    }).compileComponents();

    fixture = TestBed.createComponent(TestHost);
    await fixture.whenStable();
  });

  it('should create', () => {
    const page = fixture.nativeElement.querySelector('app-feature-page');
    expect(page).toBeTruthy();
  });

  it('should display title', () => {
    const h1 = fixture.nativeElement.querySelector('h1');
    expect(h1.textContent).toContain('Test Feature');
  });

  it('should display correct version badge', () => {
    const badge = fixture.nativeElement.querySelector('.version-badge');
    expect(badge.textContent).toContain('Angular 19');
  });

  it('should show docs link when docsUrl is provided', () => {
    const link = fixture.nativeElement.querySelector('a.docs-link');
    expect(link).toBeTruthy();
    expect(link.getAttribute('href')).toBe('https://angular.dev/test');
    expect(link.textContent).toContain('Official Docs');
  });

  it('should show all four sections (What Changed, Live Demo, Source Code, Key Takeaways)', () => {
    const sections: NodeListOf<HTMLElement> = fixture.nativeElement.querySelectorAll('.feature-section');
    expect(sections.length).toBe(4);

    const headings = Array.from(sections).map(
      s => s.querySelector('h2')!.textContent!.trim(),
    );
    expect(headings).toEqual(['What Changed', 'Live Demo', 'Source Code', 'Key Takeaways']);
  });
});
