import { describe, it, expect, beforeEach } from 'vitest';
import { TestBed, ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { Home } from './home';

describe('Home', () => {
  let fixture: ComponentFixture<Home>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Home],
      providers: [
        provideRouter([]),
        provideAnimationsAsync(),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Home);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should display the hero title', () => {
    const h1 = fixture.nativeElement.querySelector('h1');
    expect(h1.textContent).toContain('Angular 19\u201321 Feature Catalog');
  });

  it('should display all three version sections', () => {
    const sections = fixture.nativeElement.querySelectorAll('.version-section');
    expect(sections.length).toBe(3);

    const badges: NodeListOf<HTMLElement> = fixture.nativeElement.querySelectorAll('.version-badge');
    const labels = Array.from(badges).map(b => b.textContent!.trim());
    expect(labels).toEqual(['Angular 19', 'Angular 20', 'Angular 21']);
  });
});
