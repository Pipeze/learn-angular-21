import { describe, it, expect, beforeEach } from 'vitest';
import { TestBed, ComponentFixture } from '@angular/core/testing';
import { Component } from '@angular/core';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { DemoCard } from './demo-card';

@Component({
  template: `
    <app-demo-card [title]="title" [subtitle]="subtitle">
      <p data-testid="projected-content">Projected content here</p>
    </app-demo-card>
  `,
  imports: [DemoCard],
})
class TestHost {
  title = 'Test Title';
  subtitle = 'Test Subtitle';
}

describe('DemoCard', () => {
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
    const card = fixture.nativeElement.querySelector('app-demo-card');
    expect(card).toBeTruthy();
  });

  it('should display title', () => {
    const title = fixture.nativeElement.querySelector('mat-card-title');
    expect(title.textContent).toContain('Test Title');
  });

  it('should display subtitle', () => {
    const subtitle = fixture.nativeElement.querySelector('mat-card-subtitle');
    expect(subtitle.textContent).toContain('Test Subtitle');
  });

  it('should project content', () => {
    const projected = fixture.nativeElement.querySelector('[data-testid="projected-content"]');
    expect(projected).toBeTruthy();
    expect(projected.textContent).toContain('Projected content here');
  });
});
